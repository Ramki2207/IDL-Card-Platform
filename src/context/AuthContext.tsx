import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { AuthState, User } from '../types';
import { analytics } from '../utils/analytics';

interface AuthContextType extends AuthState {
  login: (email: string, password: string, cardNumber?: string) => Promise<boolean>;
  register: (userData: Partial<User> & { password: string }) => Promise<boolean>;
  logout: () => void;
  loginWithNFC: (cardId: string) => Promise<boolean>;
  updateUserProfile: (updates: Partial<User>) => Promise<boolean>;
  loading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [authState, setAuthState] = useState<AuthState>({
    user: null,
    isAuthenticated: false,
    isLoading: true,
    error: null
  });
  
  const [loading, setLoading] = useState(false);
  
  // Check for existing session on app load
  useEffect(() => {
    const checkAuth = async () => {
      try {
        const { data: { session } } = await supabase.auth.getSession();
        
        if (session?.user) {
          // Get user profile
          const { data: userProfile } = await supabase
            .from('users')
            .select('*')
            .eq('id', session.user.id)
            .single();

          if (userProfile) {
            const user: User = {
              id: userProfile.id,
              firstName: userProfile.first_name,
              lastName: userProfile.last_name,
              email: userProfile.email,
              country: userProfile.country,
              phoneNumber: userProfile.phone_number,
              cardNumber: userProfile.identity_card_number,
              profilePicture: userProfile.profile_picture_url
            };

            analytics.startSession(session.user.id);

            setAuthState({
              user,
              isAuthenticated: true,
              isLoading: false,
              error: null
            });
            return;
          }
        }
        
        setAuthState(prev => ({ ...prev, isLoading: false }));
      } catch (error) {
        console.error('Auth check error:', error);
        setAuthState({
          user: null,
          isAuthenticated: false,
          isLoading: false,
          error: null
        });
      }
    };
    
    checkAuth();
  }, []);

  // Listen for auth state changes
  useEffect(() => {
    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (event, session) => {
      if (event === 'SIGNED_OUT' || !session) {
        analytics.endSession();
        setAuthState({
          user: null,
          isAuthenticated: false,
          isLoading: false,
          error: null
        });
      }
    });

    return () => subscription.unsubscribe();
  }, []);
  
  const register = useCallback(async (userData: Partial<User> & { password: string }): Promise<boolean> => {
    setLoading(true);
    setAuthState(prev => ({ ...prev, error: null }));
    
    try {
      // Step 1: Create Supabase Auth user
      const { data: authData, error: authError } = await supabase.auth.signUp({
        email: userData.email!,
        password: userData.password,
        options: {
          data: {
            first_name: userData.firstName,
            last_name: userData.lastName,
          }
        }
      });
      
      if (authError) {
        let message = authError.message;
        if (message === 'Failed to fetch' || message.includes('fetch')) {
          message = 'Unable to connect to the server. Please check your internet connection and try again.';
        } else if (message.includes('already registered')) {
          message = 'This email is already registered. Please log in instead.';
        }
        setAuthState(prev => ({ ...prev, error: message }));
        setLoading(false);
        return false;
      }
      
      if (!authData.user) {
        setAuthState(prev => ({ ...prev, error: 'Registration failed - no user created' }));
        setLoading(false);
        return false;
      }

      // Step 2: Create user profile
      const { error: profileError } = await supabase
        .from('users')
        .insert({
          id: authData.user.id,
          email: userData.email!,
          first_name: userData.firstName!,
          last_name: userData.lastName!,
          country: userData.country!,
          phone_number: userData.phoneNumber || null,
          identity_card_number: userData.cardNumber || null,
          gender: userData.gender || null,
        });

      if (profileError) {
        // Clean up auth user if profile creation fails
        await supabase.auth.signOut();
        setAuthState(prev => ({ ...prev, error: `Profile creation failed: ${profileError.message}` }));
        setLoading(false);
        return false;
      }

      // Step 3: Initialize course progress
      const progressData = Array.from({ length: 9 }, (_, i) => ({
        user_id: authData.user.id,
        step_id: i + 1,
        status: 'not_started',
        progress_percentage: 0
      }));

      await supabase.from('course_progress').insert(progressData);

      // If we have a session (email confirmation disabled), set up the user
      if (authData.session) {
        const user: User = {
          id: authData.user.id,
          firstName: userData.firstName!,
          lastName: userData.lastName!,
          email: userData.email!,
          country: userData.country!,
          phoneNumber: userData.phoneNumber,
          cardNumber: userData.cardNumber,
          profilePicture: userData.profilePicture
        };

        analytics.startSession(authData.user.id);

        setAuthState({
          user,
          isAuthenticated: true,
          isLoading: false,
          error: null
        });
      } else {
        // Email confirmation is enabled
        setAuthState(prev => ({ 
          ...prev, 
          error: 'Registration successful! Please check your email to confirm your account before logging in.',
          isLoading: false 
        }));
      }
      
      setLoading(false);
      return true;
    } catch (error) {
      console.error('Registration error:', error);
      setAuthState(prev => ({
        ...prev,
        error: error instanceof Error ? error.message : 'Registration failed',
        isLoading: false
      }));
      
      setLoading(false);
      return false;
    }
  }, []);

  const login = useCallback(async (email: string, password: string, cardNumber?: string): Promise<boolean> => {
    setLoading(true);
    setAuthState(prev => ({ ...prev, error: null }));
    
    try {
      // Step 1: Authenticate with Supabase
      const { data: authData, error: authError } = await supabase.auth.signInWithPassword({
        email,
        password
      });
      
      if (authError) {
        let errorMessage = 'Invalid email or password. Please check your credentials and try again.';
        
        if (authError.message === 'Failed to fetch' || authError.message.includes('fetch')) {
          errorMessage = 'Unable to connect to the server. Please check your internet connection and try again.';
        } else if (authError.message.includes('email_not_confirmed')) {
          errorMessage = 'Please check your email and click the confirmation link before logging in.';
        } else if (authError.message.includes('invalid_credentials')) {
          errorMessage = 'Invalid email or password. Please check your credentials and try again.';
        }
        
        setAuthState(prev => ({ ...prev, error: errorMessage }));
        setLoading(false);
        return false;
      }
      
      if (!authData.user || !authData.session) {
        setAuthState(prev => ({ ...prev, error: 'Login failed - no session created' }));
        setLoading(false);
        return false;
      }

      // Step 2: Get user profile
      const { data: userProfile, error: profileError } = await supabase
        .from('users')
        .select('*')
        .eq('id', authData.user.id)
        .single();

      if (profileError || !userProfile) {
        setAuthState(prev => ({ ...prev, error: 'User profile not found. Please contact support.' }));
        setLoading(false);
        return false;
      }
      
      // Step 3: Verify card number if provided
      if (cardNumber && userProfile.identity_card_number !== cardNumber) {
        setAuthState(prev => ({ ...prev, error: 'Identity Card Number does not match your account.' }));
        setLoading(false);
        return false;
      }

      // Step 4: Update last login
      await supabase
        .from('users')
        .update({ last_login: new Date().toISOString() })
        .eq('id', authData.user.id);

      // Step 5: Set up user state
      const user: User = {
        id: userProfile.id,
        firstName: userProfile.first_name,
        lastName: userProfile.last_name,
        email: userProfile.email,
        country: userProfile.country,
        phoneNumber: userProfile.phone_number,
        cardNumber: userProfile.identity_card_number,
        profilePicture: userProfile.profile_picture_url
      };

      analytics.startSession(authData.user.id);

      setAuthState({
        user,
        isAuthenticated: true,
        isLoading: false,
        error: null
      });
      
      setLoading(false);
      return true;
    } catch (error) {
      console.error('Login error:', error);
      setAuthState(prev => ({
        ...prev,
        error: error instanceof Error ? error.message : 'Login failed. Please try again.',
        isLoading: false
      }));
      
      setLoading(false);
      return false;
    }
  }, []);

  const loginWithNFC = useCallback(async (cardId: string): Promise<boolean> => {
    setLoading(true);
    setAuthState(prev => ({ ...prev, error: null }));
    
    try {
      // Find user by card number
      const { data: userProfile, error: profileError } = await supabase
        .from('users')
        .select('*')
        .eq('identity_card_number', cardId)
        .maybeSingle();

      if (profileError) {
        setAuthState(prev => ({
          ...prev,
          error: 'Failed to authenticate with Identity Card. Please try again.',
          isLoading: false
        }));
        setLoading(false);
        return false;
      }

      if (!userProfile) {
        setAuthState(prev => ({
          ...prev,
          error: 'Identity Card not found or not registered.',
          isLoading: false
        }));
        setLoading(false);
        return false;
      }
      
      // Update last login
      await supabase
        .from('users')
        .update({ last_login: new Date().toISOString() })
        .eq('id', userProfile.id);

      const user: User = {
        id: userProfile.id,
        firstName: userProfile.first_name,
        lastName: userProfile.last_name,
        email: userProfile.email,
        country: userProfile.country,
        phoneNumber: userProfile.phone_number,
        cardNumber: userProfile.identity_card_number,
        profilePicture: userProfile.profile_picture_url
      };

      analytics.startSession(userProfile.id);
      
      setAuthState({
        user,
        isAuthenticated: true,
        isLoading: false,
        error: null
      });
      
      setLoading(false);
      return true;
    } catch (error) {
      console.error('NFC login error:', error);
      setAuthState(prev => ({
        ...prev,
        error: error instanceof Error ? error.message : 'NFC authentication failed',
        isLoading: false
      }));
      
      setLoading(false);
      return false;
    }
  }, []);

  const updateUserProfile = useCallback(async (updates: Partial<User>): Promise<boolean> => {
    setLoading(true);
    
    try {
      if (!authState.user) {
        throw new Error('No user logged in');
      }
      
      const { data: updatedProfile, error } = await supabase
        .from('users')
        .update({
          first_name: updates.firstName || authState.user.firstName,
          last_name: updates.lastName || authState.user.lastName,
          country: updates.country || authState.user.country,
          phone_number: updates.phoneNumber || authState.user.phoneNumber,
          profile_picture_url: updates.profilePicture || authState.user.profilePicture,
          updated_at: new Date().toISOString()
        })
        .eq('id', authState.user.id)
        .select()
        .single();

      if (error) throw error;

      const updatedUser: User = {
        id: updatedProfile.id,
        firstName: updatedProfile.first_name,
        lastName: updatedProfile.last_name,
        email: updatedProfile.email,
        country: updatedProfile.country,
        phoneNumber: updatedProfile.phone_number,
        cardNumber: updatedProfile.identity_card_number,
        profilePicture: updatedProfile.profile_picture_url
      };
      
      setAuthState(prev => ({
        ...prev,
        user: updatedUser
      }));
      
      setLoading(false);
      return true;
    } catch (error) {
      console.error('Profile update error:', error);
      setAuthState(prev => ({
        ...prev,
        error: error instanceof Error ? error.message : 'Failed to update profile'
      }));
      
      setLoading(false);
      return false;
    }
  }, [authState.user]);

  const logout = useCallback(async () => {
    analytics.endSession();
    await supabase.auth.signOut();
    setAuthState({
      user: null,
      isAuthenticated: false,
      isLoading: false,
      error: null
    });
  }, []);
  
  return (
    <AuthContext.Provider
      value={{
        ...authState,
        login,
        register,
        logout,
        loginWithNFC,
        updateUserProfile,
        loading
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};