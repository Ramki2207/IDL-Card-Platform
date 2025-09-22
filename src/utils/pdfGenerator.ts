import jsPDF from 'jspdf';

interface PDFResource {
  id: string;
  title: string;
  stepId: number;
  type: 'worksheet' | 'assessment' | 'guide' | 'template' | 'workbook' | 'checklist' | 'framework';
}

export class PDFGenerator {
  private doc: jsPDF;
  
  constructor() {
    this.doc = new jsPDF();
  }

  private addHeader(title: string, stepNumber: number) {
    // Header background
    this.doc.setFillColor(0, 0, 51); // #000033
    this.doc.rect(0, 0, 210, 30, 'F');
    
    // Stedman Graham branding
    this.doc.setTextColor(255, 255, 255);
    this.doc.setFontSize(12);
    this.doc.setFont('helvetica', 'bold');
    this.doc.text('STEDMAN GRAHAM', 20, 12);
    
    this.doc.setFontSize(10);
    this.doc.setFont('helvetica', 'normal');
    this.doc.text('IDENTITY LEADERSHIP™', 20, 18);
    
    // Step indicator
    this.doc.setFontSize(10);
    this.doc.text(`STEP ${stepNumber}`, 170, 15);
    
    // Title
    this.doc.setTextColor(0, 0, 0);
    this.doc.setFontSize(18);
    this.doc.setFont('helvetica', 'bold');
    this.doc.text(title, 20, 45);
    
    // Underline
    this.doc.setDrawColor(59, 130, 246); // Blue
    this.doc.setLineWidth(2);
    this.doc.line(20, 48, 190, 48);
  }

  private addFooter(pageNumber: number = 1) {
    this.doc.setTextColor(128, 128, 128);
    this.doc.setFontSize(8);
    this.doc.text('© Stedman Graham Identity Leadership', 20, 285);
    this.doc.text(`Page ${pageNumber}`, 180, 285);
  }

  private addSection(title: string, yPosition: number): number {
    this.doc.setTextColor(59, 130, 246); // Blue
    this.doc.setFontSize(14);
    this.doc.setFont('helvetica', 'bold');
    this.doc.text(title, 20, yPosition);
    
    this.doc.setDrawColor(59, 130, 246);
    this.doc.setLineWidth(0.5);
    this.doc.line(20, yPosition + 2, 190, yPosition + 2);
    
    return yPosition + 10;
  }

  private addText(text: string, yPosition: number, options: { 
    fontSize?: number, 
    fontStyle?: 'normal' | 'bold' | 'italic',
    color?: [number, number, number],
    maxWidth?: number 
  } = {}): number {
    const { fontSize = 10, fontStyle = 'normal', color = [0, 0, 0], maxWidth = 170 } = options;
    
    this.doc.setTextColor(color[0], color[1], color[2]);
    this.doc.setFontSize(fontSize);
    this.doc.setFont('helvetica', fontStyle);
    
    const lines = this.doc.splitTextToSize(text, maxWidth);
    this.doc.text(lines, 20, yPosition);
    
    return yPosition + (lines.length * (fontSize * 0.4)) + 5;
  }

  private addWorksheetField(label: string, yPosition: number, height: number = 20): number {
    this.doc.setTextColor(0, 0, 0);
    this.doc.setFontSize(11);
    this.doc.setFont('helvetica', 'bold');
    this.doc.text(label, 20, yPosition);
    
    // Field box
    this.doc.setDrawColor(200, 200, 200);
    this.doc.setLineWidth(0.5);
    this.doc.rect(20, yPosition + 3, 170, height);
    
    // Lines for writing
    this.doc.setDrawColor(230, 230, 230);
    this.doc.setLineWidth(0.2);
    for (let i = 1; i < height / 5; i++) {
      this.doc.line(22, yPosition + 3 + (i * 5), 188, yPosition + 3 + (i * 5));
    }
    
    return yPosition + height + 10;
  }

  generateAthleticIdentityWorksheet(): void {
    this.addHeader('Identity Foundation Map', 1);
    
    let yPos = 60;
    
    yPos = this.addText(
      'This worksheet will help you create a visual map of your authentic identity versus the roles you play in life. Understanding this distinction is crucial for developing a strong, authentic sense of self.',
      yPos,
      { fontSize: 11, color: [60, 60, 60] }
    );
    
    yPos = this.addSection('Instructions', yPos + 5);
    yPos = this.addText(
      '• Be honest and specific in your responses\n• Think beyond your roles - consider who you truly are\n• Use this as a foundation for your personal development journey',
      yPos,
      { fontSize: 10 }
    );
    
    yPos = this.addSection('Part 1: Your External Identity (Roles & Labels)', yPos + 10);
    yPos = this.addWorksheetField('Describe the roles you play and labels others give you:', yPos, 25);
    
    yPos = this.addWorksheetField('What do others expect from you in these roles?', yPos, 20);
    
    yPos = this.addWorksheetField('How do others see you based on these external factors?', yPos, 20);
    
    // Check if we need a new page
    if (yPos > 220) {
      this.doc.addPage();
      yPos = 20;
    }
    
    yPos = this.addSection('Part 2: Your Authentic Identity', yPos + 10);
    yPos = this.addWorksheetField('Describe who you truly are beyond roles and expectations (values, character, essence):', yPos, 25);
    
    yPos = this.addWorksheetField('What are your core values and beliefs?', yPos, 20);
    
    yPos = this.addWorksheetField('What brings you joy and fulfillment regardless of external circumstances?', yPos, 20);
    
    if (yPos > 220) {
      this.doc.addPage();
      yPos = 20;
    }
    
    yPos = this.addSection('Part 3: Integration & Reflection', yPos + 10);
    yPos = this.addWorksheetField('What aspects of your external roles and authentic identity align?', yPos, 20);
    
    yPos = this.addWorksheetField('Where do you feel pressure to be someone you\'re not?', yPos, 20);
    
    yPos = this.addWorksheetField('How can you live more authentically while fulfilling your responsibilities?', yPos, 20);
    
    this.addFooter();
  }

  generateCoreValuesAssessment(): void {
    this.addHeader('Core Values Assessment Tool', 1);
    
    let yPos = 60;
    
    yPos = this.addText(
      'This assessment will help you identify your core values and understand how they influence your decisions and shape your character.',
      yPos,
      { fontSize: 11, color: [60, 60, 60] }
    );
    
    yPos = this.addSection('Instructions', yPos + 5);
    yPos = this.addText(
      'Rate each value from 1-10 based on how important it is to who you are and how you want to live:\n1 = Not important at all | 10 = Extremely important',
      yPos,
      { fontSize: 10 }
    );
    
    yPos = this.addSection('Values Assessment', yPos + 10);
    
    const values = [
      'Excellence', 'Integrity', 'Perseverance', 'Teamwork', 'Discipline',
      'Respect', 'Courage', 'Leadership', 'Humility', 'Dedication',
      'Innovation', 'Compassion', 'Authenticity', 'Growth', 'Balance'
    ];
    
    // Create assessment grid
    this.doc.setFontSize(10);
    this.doc.setFont('helvetica', 'bold');
    this.doc.text('Value', 25, yPos);
    this.doc.text('Rating (1-10)', 120, yPos);
    this.doc.text('Why is this important to you?', 150, yPos);
    
    yPos += 5;
    this.doc.setDrawColor(0, 0, 0);
    this.doc.setLineWidth(0.5);
    this.doc.line(20, yPos, 190, yPos);
    yPos += 5;
    
    values.forEach((value, index) => {
      if (yPos > 250) {
        this.doc.addPage();
        yPos = 20;
      }
      
      this.doc.setFont('helvetica', 'normal');
      this.doc.text(value, 25, yPos);
      
      // Rating box
      this.doc.rect(120, yPos - 3, 15, 6);
      
      // Notes line
      this.doc.setDrawColor(200, 200, 200);
      this.doc.setLineWidth(0.3);
      this.doc.line(150, yPos, 185, yPos);
      
      yPos += 8;
    });
    
    if (yPos > 220) {
      this.doc.addPage();
      yPos = 20;
    }
    
    yPos = this.addSection('Reflection', yPos + 10);
    yPos = this.addWorksheetField('Based on your ratings, what are your top 5 values?', yPos, 15);
    yPos = this.addWorksheetField('How do these values guide your daily decisions?', yPos, 20);
    yPos = this.addWorksheetField('How can you better align your actions with these values?', yPos, 20);
    
    this.addFooter();
  }

  generateVisionPlanningTemplate(): void {
    this.addHeader('Life Vision Planning Template', 2);
    
    let yPos = 60;
    
    yPos = this.addText(
      'Use this template to create a comprehensive vision for your life that encompasses all areas that matter to you.',
      yPos,
      { fontSize: 11, color: [60, 60, 60] }
    );
    
    yPos = this.addSection('Vision Statement Framework', yPos + 5);
    yPos = this.addText(
      'A powerful vision statement should be:\n• Specific and measurable\n• Inspiring and motivating\n• Aligned with your values\n• Comprehensive across all life areas',
      yPos,
      { fontSize: 10 }
    );
    
    yPos = this.addSection('Career & Professional Goals (Next 1-5 Years)', yPos + 10);
    yPos = this.addWorksheetField('Career Aspirations:', yPos, 20);
    yPos = this.addWorksheetField('Professional Milestones:', yPos, 20);
    yPos = this.addWorksheetField('Skill Development Goals:', yPos, 20);
    
    if (yPos > 220) {
      this.doc.addPage();
      yPos = 20;
    }
    
    yPos = this.addSection('Personal & Life Goals', yPos + 10);
    yPos = this.addWorksheetField('Education & Career:', yPos, 20);
    yPos = this.addWorksheetField('Relationships & Family:', yPos, 20);
    yPos = this.addWorksheetField('Personal Growth:', yPos, 20);
    
    if (yPos > 220) {
      this.doc.addPage();
      yPos = 20;
    }
    
    yPos = this.addSection('Your Vision Statement', yPos + 10);
    yPos = this.addWorksheetField('Write your complete vision statement (integrate all areas of your life):', yPos, 30);
    
    yPos = this.addSection('Action Steps', yPos + 10);
    yPos = this.addWorksheetField('Daily actions to achieve this vision:', yPos, 25);
    
    this.addFooter();
  }

  generateGoalSettingWorkbook(): void {
    this.addHeader('Strategic Life Planning Template', 3);
    
    let yPos = 60;
    
    yPos = this.addText(
      'This comprehensive template will help you create a strategic plan for achieving your vision and goals.',
      yPos,
      { fontSize: 11, color: [60, 60, 60] }
    );
    
    yPos = this.addSection('SMART Goals Framework', yPos + 5);
    yPos = this.addText(
      'Specific - Measurable - Achievable - Relevant - Time-bound',
      yPos,
      { fontSize: 12, fontStyle: 'bold', color: [59, 130, 246] }
    );
    
    yPos = this.addSection('Short-term Goals (3-6 months)', yPos + 10);
    for (let i = 1; i <= 3; i++) {
      yPos = this.addWorksheetField(`Goal ${i}:`, yPos, 15);
      yPos = this.addWorksheetField(`Action steps:`, yPos, 10);
      yPos = this.addWorksheetField(`Success metrics:`, yPos, 8);
      yPos += 5;
    }
    
    if (yPos > 220) {
      this.doc.addPage();
      yPos = 20;
    }
    
    yPos = this.addSection('Long-term Goals (1-3 years)', yPos + 10);
    for (let i = 1; i <= 3; i++) {
      yPos = this.addWorksheetField(`Goal ${i}:`, yPos, 15);
      yPos = this.addWorksheetField(`Milestones:`, yPos, 10);
      yPos += 5;
    }
    
    this.addFooter();
  }

  generateMentalTrainingExercises(): void {
    this.addHeader('Goal Achievement Strategies', 3);
    
    let yPos = 60;
    
    yPos = this.addText(
      'These strategies are designed to help you overcome obstacles and achieve your goals.',
      yPos,
      { fontSize: 11, color: [60, 60, 60] }
    );
    
    yPos = this.addSection('Visualization Techniques', yPos + 5);
    yPos = this.addText(
      '1. Success Visualization\n   • Close your eyes and visualize achieving your goals\n   • Include all senses (sight, sound, feel)\n   • Practice 10-15 minutes daily\n\n2. Obstacle Visualization\n   • See yourself overcoming challenges\n   • Feel the confidence of perseverance\n   • Visualize multiple solutions to problems',
      yPos,
      { fontSize: 10 }
    );
    
    yPos = this.addSection('Confidence Building Exercises', yPos + 15);
    yPos = this.addText(
      '1. Success Journal\n   • Write down 3 things you did well each day\n   • Include both professional and personal achievements\n   • Review weekly to build confidence\n\n2. Positive Self-Talk\n   • Replace negative thoughts with positive ones\n   • Use present tense affirmations\n   • Practice during challenging situations',
      yPos,
      { fontSize: 10 }
    );
    
    yPos = this.addSection('Focus and Concentration', yPos + 15);
    yPos = this.addText(
      '1. Breathing Exercises\n   • 4-7-8 breathing technique\n   • Use before important meetings or decisions\n   • Practice daily for 5-10 minutes\n\n2. Mindfulness Training\n   • Focus on present moment\n   • Observe thoughts without judgment\n   • Improves concentration and decision-making',
      yPos,
      { fontSize: 10 }
    );
    
    this.addFooter();
  }

  generateAthleteCodeTemplate(): void {
    this.addHeader('Personal Code Template', 4);
    
    let yPos = 60;
    
    yPos = this.addText(
      'Your Personal Code is a set of non-negotiable standards that guide your behavior in all areas of life.',
      yPos,
      { fontSize: 11, color: [60, 60, 60] }
    );
    
    yPos = this.addSection('Core Principles', yPos + 5);
    yPos = this.addWorksheetField('My commitment to excellence means:', yPos, 20);
    yPos = this.addWorksheetField('My commitment to integrity means:', yPos, 20);
    yPos = this.addWorksheetField('My commitment to respect means:', yPos, 20);
    
    if (yPos > 220) {
      this.doc.addPage();
      yPos = 20;
    }
    
    yPos = this.addSection('Professional Standards', yPos + 10);
    yPos = this.addWorksheetField('I will always:', yPos, 25);
    yPos = this.addWorksheetField('I will never:', yPos, 25);
    
    yPos = this.addSection('Personal Standards', yPos + 10);
    yPos = this.addWorksheetField('In challenging situations, I commit to:', yPos, 20);
    yPos = this.addWorksheetField('In my relationships, I will:', yPos, 20);
    yPos = this.addWorksheetField('When facing setbacks, I will:', yPos, 20);
    
    this.addFooter();
  }

  generateDecisionMakingFramework(): void {
    this.addHeader('Decision-Making Framework', 4);
    
    let yPos = 60;
    
    yPos = this.addText(
      'Use this framework to make decisions that align with your identity and values.',
      yPos,
      { fontSize: 11, color: [60, 60, 60] }
    );
    
    yPos = this.addSection('The IDENTITY Decision Model', yPos + 5);
    yPos = this.addText(
      'I - Identify the decision\nD - Determine your values\nE - Explore options\nN - Note consequences\nT - Test against identity\nI - Implement decision\nT - Track results\nY - Yield to learning',
      yPos,
      { fontSize: 11, fontStyle: 'bold', color: [59, 130, 246] }
    );
    
    yPos = this.addSection('Decision Worksheet', yPos + 15);
    yPos = this.addWorksheetField('What decision do I need to make?', yPos, 15);
    yPos = this.addWorksheetField('What are my relevant values?', yPos, 15);
    yPos = this.addWorksheetField('What are my options?', yPos, 20);
    yPos = this.addWorksheetField('What are the potential consequences?', yPos, 20);
    yPos = this.addWorksheetField('Which option best aligns with my identity?', yPos, 15);
    
    this.addFooter();
  }

  generatePeakPerformanceChecklist(): void {
    this.addHeader('Breakthrough Success Checklist', 5);
    
    let yPos = 60;
    
    yPos = this.addText(
      'Use this checklist to ensure you\'re prepared for breakthrough results in pursuing your goals.',
      yPos,
      { fontSize: 11, color: [60, 60, 60] }
    );
    
    yPos = this.addSection('Physical & Mental Preparation', yPos + 5);
    const physicalItems = [
      'Proper nutrition and self-care',
      'Adequate sleep (7-9 hours)',
      'Regular exercise and movement',
      'Environment organized and ready',
      'Feeling energized and healthy'
    ];
    
    physicalItems.forEach(item => {
      this.doc.rect(25, yPos - 2, 3, 3);
      this.doc.text(item, 32, yPos);
      yPos += 6;
    });
    
    yPos = this.addSection('Mental Preparation', yPos + 5);
    const mentalItems = [
      'Goals clearly defined',
      'Visualization completed',
      'Positive self-talk practiced',
      'Focus and concentration sharp',
      'Confidence level high'
    ];
    
    mentalItems.forEach(item => {
      this.doc.rect(25, yPos - 2, 3, 3);
      this.doc.text(item, 32, yPos);
      yPos += 6;
    });
    
    yPos = this.addSection('Emotional Preparation', yPos + 5);
    const emotionalItems = [
      'Stress and anxiety managed',
      'Motivation and energy high',
      'Emotions under control',
      'Ready to take action',
      'Enjoying the process'
    ];
    
    emotionalItems.forEach(item => {
      this.doc.rect(25, yPos - 2, 3, 3);
      this.doc.text(item, 32, yPos);
      yPos += 6;
    });
    
    this.addFooter();
  }

  generateBreakthroughTrainingGuide(): void {
    this.addHeader('Comfort Zone Expansion Guide', 5);
    
    let yPos = 60;
    
    yPos = this.addText(
      'This guide will help you systematically expand your comfort zone and achieve breakthrough results.',
      yPos,
      { fontSize: 11, color: [60, 60, 60] }
    );
    
    yPos = this.addSection('Breakthrough Principles', yPos + 5);
    yPos = this.addText(
      '1. Progressive Challenge\n   • Gradually increase difficulty and complexity\n   • Challenge yourself beyond comfort zone\n   • Track progress consistently\n\n2. Mental Barriers\n   • Identify limiting beliefs\n   • Replace with empowering thoughts\n   • Visualize breaking through barriers\n\n3. Recovery and Reflection\n   • Allow time for processing and integration\n   • Listen to your intuition\n   • Adapt approach based on results',
      yPos,
      { fontSize: 10 }
    );
    
    yPos = this.addSection('30-Day Breakthrough Challenge', yPos + 20);
    yPos = this.addWorksheetField('Current comfort zone boundaries:', yPos, 10);
    yPos = this.addWorksheetField('Breakthrough goal:', yPos, 10);
    yPos = this.addWorksheetField('Daily actions to achieve breakthrough:', yPos, 20);
    yPos = this.addWorksheetField('Weekly progress tracking method:', yPos, 15);
    
    this.addFooter();
  }

  generateTransitionPlanningWorkbook(): void {
    this.addHeader('Life Transition Planning Workbook', 6);
    
    let yPos = 60;
    
    yPos = this.addText(
      'Navigate life transitions with confidence using this comprehensive planning workbook.',
      yPos,
      { fontSize: 11, color: [60, 60, 60] }
    );
    
    yPos = this.addSection('Transition Assessment', yPos + 5);
    yPos = this.addWorksheetField('What transition am I facing?', yPos, 15);
    yPos = this.addWorksheetField('What opportunities does this create?', yPos, 15);
    yPos = this.addWorksheetField('What challenges might I encounter?', yPos, 15);
    yPos = this.addWorksheetField('What resources do I have available?', yPos, 15);
    
    if (yPos > 220) {
      this.doc.addPage();
      yPos = 20;
    }
    
    yPos = this.addSection('Transition Action Plan', yPos + 10);
    yPos = this.addWorksheetField('Immediate steps (next 30 days):', yPos, 20);
    yPos = this.addWorksheetField('Short-term goals (3-6 months):', yPos, 20);
    yPos = this.addWorksheetField('Long-term vision (1+ years):', yPos, 20);
    
    this.addFooter();
  }

  generateResilienceAssessmentTool(): void {
    this.addHeader('Resilience Assessment Tool', 6);
    
    let yPos = 60;
    
    yPos = this.addText(
      'Assess your current resilience level and identify areas for improvement.',
      yPos,
      { fontSize: 11, color: [60, 60, 60] }
    );
    
    yPos = this.addSection('Resilience Factors', yPos + 5);
    
    const factors = [
      'Adaptability to change',
      'Emotional regulation',
      'Problem-solving skills',
      'Social support network',
      'Optimistic mindset',
      'Self-confidence',
      'Stress management',
      'Recovery from setbacks'
    ];
    
    this.doc.setFontSize(10);
    this.doc.text('Factor', 25, yPos);
    this.doc.text('Current Level (1-10)', 100, yPos);
    this.doc.text('Improvement Plan', 150, yPos);
    yPos += 5;
    
    this.doc.setDrawColor(0, 0, 0);
    this.doc.line(20, yPos, 190, yPos);
    yPos += 5;
    
    factors.forEach(factor => {
      this.doc.text(factor, 25, yPos);
      this.doc.rect(110, yPos - 3, 15, 6);
      this.doc.line(150, yPos, 185, yPos);
      yPos += 8;
    });
    
    yPos = this.addSection('Development Plan', yPos + 10);
    yPos = this.addWorksheetField('Areas needing most improvement:', yPos, 15);
    yPos = this.addWorksheetField('Specific actions to build resilience:', yPos, 20);
    
    this.addFooter();
  }

  generateTeamBuildingTemplate(): void {
    this.addHeader('Team Building Template', 7);
    
    let yPos = 60;
    
    yPos = this.addText(
      'Design your ideal support team to maximize your athletic and personal potential.',
      yPos,
      { fontSize: 11, color: [60, 60, 60] }
    );
    
    yPos = this.addSection('Core Team Roles', yPos + 5);
    
    const roles = [
      { role: 'Head Coach', description: 'Technical and tactical development' },
      { role: 'Mental Performance Coach', description: 'Psychological skills training' },
      { role: 'Strength & Conditioning', description: 'Physical preparation' },
      { role: 'Nutritionist', description: 'Fueling and recovery' },
      { role: 'Medical Team', description: 'Health and injury prevention' },
      { role: 'Mentor', description: 'Life guidance and wisdom' }
    ];
    
    roles.forEach(({ role, description }) => {
      yPos = this.addWorksheetField(`${role} - ${description}`, yPos, 12);
      yPos = this.addWorksheetField('Current person in this role:', yPos - 5, 8);
      yPos = this.addWorksheetField('Ideal qualities needed:', yPos - 5, 8);
      yPos += 5;
    });
    
    this.addFooter();
  }

  generateMentorshipGuide(): void {
    this.addHeader('Mentorship Guide', 7);
    
    let yPos = 60;
    
    yPos = this.addText(
      'Learn how to find, approach, and work effectively with mentors who can accelerate your development.',
      yPos,
      { fontSize: 11, color: [60, 60, 60] }
    );
    
    yPos = this.addSection('Identifying Potential Mentors', yPos + 5);
    yPos = this.addText(
      '• Look for people who have achieved what you want to achieve\n• Consider both athletic and life mentors\n• Seek diverse perspectives and experiences\n• Value character and integrity over just success',
      yPos,
      { fontSize: 10 }
    );
    
    yPos = this.addSection('Approaching a Mentor', yPos + 10);
    yPos = this.addText(
      '• Be clear about what you\'re seeking\n• Show respect for their time\n• Demonstrate your commitment to growth\n• Offer value in return when possible',
      yPos,
      { fontSize: 10 }
    );
    
    yPos = this.addSection('Mentor Relationship Planning', yPos + 10);
    yPos = this.addWorksheetField('Potential mentors I want to approach:', yPos, 20);
    yPos = this.addWorksheetField('What I hope to learn from each:', yPos, 20);
    yPos = this.addWorksheetField('How I can add value to the relationship:', yPos, 20);
    
    this.addFooter();
  }

  generateDecisionMatrixTemplate(): void {
    this.addHeader('Decision Matrix Template', 8);
    
    let yPos = 60;
    
    yPos = this.addText(
      'Use this matrix to make complex decisions by weighing options against your values and goals.',
      yPos,
      { fontSize: 11, color: [60, 60, 60] }
    );
    
    yPos = this.addSection('Decision Matrix Instructions', yPos + 5);
    yPos = this.addText(
      '1. Define your decision clearly\n2. List your options\n3. Identify evaluation criteria\n4. Weight each criterion (1-10)\n5. Score each option (1-10)\n6. Calculate weighted scores\n7. Choose highest scoring option',
      yPos,
      { fontSize: 10 }
    );
    
    yPos = this.addSection('Decision Matrix Worksheet', yPos + 15);
    yPos = this.addWorksheetField('Decision to be made:', yPos, 15);
    
    // Create matrix table
    yPos += 5;
    this.doc.setFontSize(9);
    this.doc.text('Criteria', 25, yPos);
    this.doc.text('Weight', 70, yPos);
    this.doc.text('Option 1', 90, yPos);
    this.doc.text('Option 2', 120, yPos);
    this.doc.text('Option 3', 150, yPos);
    
    yPos += 5;
    this.doc.line(20, yPos, 180, yPos);
    
    for (let i = 0; i < 6; i++) {
      yPos += 8;
      this.doc.line(20, yPos - 5, 25, yPos - 5);
      this.doc.rect(70, yPos - 7, 15, 5);
      this.doc.rect(90, yPos - 7, 15, 5);
      this.doc.rect(120, yPos - 7, 15, 5);
      this.doc.rect(150, yPos - 7, 15, 5);
    }
    
    this.addFooter();
  }

  generateStrategicPlanningWorkbook(): void {
    this.addHeader('Strategic Planning Workbook', 8);
    
    let yPos = 60;
    
    yPos = this.addText(
      'Develop comprehensive strategies for your next major competition or season.',
      yPos,
      { fontSize: 11, color: [60, 60, 60] }
    );
    
    yPos = this.addSection('Strategic Analysis', yPos + 5);
    yPos = this.addWorksheetField('Competition/Season Goal:', yPos, 15);
    yPos = this.addWorksheetField('Current Strengths:', yPos, 20);
    yPos = this.addWorksheetField('Areas for Improvement:', yPos, 20);
    yPos = this.addWorksheetField('Opportunities:', yPos, 15);
    yPos = this.addWorksheetField('Potential Challenges:', yPos, 15);
    
    if (yPos > 220) {
      this.doc.addPage();
      yPos = 20;
    }
    
    yPos = this.addSection('Strategic Plan', yPos + 10);
    yPos = this.addWorksheetField('Key strategies to achieve goal:', yPos, 25);
    yPos = this.addWorksheetField('Timeline and milestones:', yPos, 20);
    yPos = this.addWorksheetField('Success metrics:', yPos, 15);
    
    this.addFooter();
  }

  generateCommitmentPlanningGuide(): void {
    this.addHeader('Vision Commitment Guide', 9);
    
    let yPos = 60;
    
    yPos = this.addText(
      'Create a formal commitment to your vision with specific, actionable steps and accountability measures.',
      yPos,
      { fontSize: 11, color: [60, 60, 60] }
    );
    
    yPos = this.addSection('Commitment Contract Elements', yPos + 5);
    yPos = this.addText(
      '• Clear vision statement\n• Specific goals and timelines\n• Daily/weekly actions\n• Accountability measures\n• Consequences for not following through\n• Rewards for achieving milestones',
      yPos,
      { fontSize: 10 }
    );
    
    yPos = this.addSection('My Commitment Contract', yPos + 15);
    yPos = this.addWorksheetField('My vision statement:', yPos, 20);
    yPos = this.addWorksheetField('My specific commitments:', yPos, 25);
    yPos = this.addWorksheetField('Daily actions I will take:', yPos, 20);
    yPos = this.addWorksheetField('How I will track progress:', yPos, 15);
    yPos = this.addWorksheetField('My accountability partner(s):', yPos, 10);
    
    if (yPos > 220) {
      this.doc.addPage();
      yPos = 20;
    }
    
    yPos = this.addSection('Signature and Date', yPos + 10);
    yPos = this.addText('By signing below, I commit to following through on this plan:', yPos);
    yPos += 15;
    this.doc.line(20, yPos, 100, yPos);
    this.doc.text('Signature', 20, yPos + 8);
    this.doc.line(130, yPos, 180, yPos);
    this.doc.text('Date', 130, yPos + 8);
    
    this.addFooter();
  }

  generateLegacyBuildingWorkbook(): void {
    this.addHeader('Impact & Legacy Workbook', 9);
    
    let yPos = 60;
    
    yPos = this.addText(
      'Define the legacy you want to leave and the impact you want to make in the world.',
      yPos,
      { fontSize: 11, color: [60, 60, 60] }
    );
    
    yPos = this.addSection('Legacy Reflection', yPos + 5);
    yPos = this.addWorksheetField('How do I want to be remembered professionally?', yPos, 20);
    yPos = this.addWorksheetField('How do I want to be remembered as a person?', yPos, 20);
    yPos = this.addWorksheetField('What impact do I want to have on others?', yPos, 20);
    
    if (yPos > 220) {
      this.doc.addPage();
      yPos = 20;
    }
    
    yPos = this.addSection('Legacy Action Plan', yPos + 10);
    yPos = this.addWorksheetField('Actions I will take to build my professional legacy:', yPos, 25);
    yPos = this.addWorksheetField('Actions I will take to build my personal legacy:', yPos, 25);
    yPos = this.addWorksheetField('How I will mentor and inspire others:', yPos, 20);
    
    this.addFooter();
  }

  download(filename: string): void {
    this.doc.save(filename);
  }
}

// Resource generation functions
export const generatePDF = (resourceId: string): void => {
  const generator = new PDFGenerator();
  
  switch (resourceId) {
    case 'r1-1':
      generator.generateAthleticIdentityWorksheet();
      generator.download('Identity_Foundation_Worksheet.pdf');
      break;
    case 'r1-2':
      generator.generateCoreValuesAssessment();
      generator.download('Core_Values_Assessment_Tool.pdf');
      break;
    case 'r2-1':
      generator.generateVisionPlanningTemplate();
      generator.download('Life_Vision_Planning_Template.pdf');
      break;
    case 'r2-2':
      generator.generateTransitionPlanningWorkbook();
      generator.download('Goal_Setting_Guide.pdf');
      break;
    case 'r3-1':
      generator.generateGoalSettingWorkbook();
      generator.download('Strategic_Life_Planning_Template.pdf');
      break;
    case 'r3-2':
      generator.generateMentalTrainingExercises();
      generator.download('Goal_Achievement_Strategies.pdf');
      break;
    case 'r4-1':
      generator.generateAthleteCodeTemplate();
      generator.download('Personal_Code_Template.pdf');
      break;
    case 'r4-2':
      generator.generateDecisionMakingFramework();
      generator.download('Decision_Making_Framework.pdf');
      break;
    case 'r5-1':
      generator.generatePeakPerformanceChecklist();
      generator.download('Breakthrough_Success_Checklist.pdf');
      break;
    case 'r5-2':
      generator.generateBreakthroughTrainingGuide();
      generator.download('Comfort_Zone_Expansion_Guide.pdf');
      break;
    case 'r6-1':
      generator.generateTransitionPlanningWorkbook();
      generator.download('Life_Transition_Planning_Workbook.pdf');
      break;
    case 'r6-2':
      generator.generateResilienceAssessmentTool();
      generator.download('Resilience_Assessment_Tool.pdf');
      break;
    case 'r7-1':
      generator.generateTeamBuildingTemplate();
      generator.download('Team_Building_Template.pdf');
      break;
    case 'r7-2':
      generator.generateMentorshipGuide();
      generator.download('Mentorship_Guide.pdf');
      break;
    case 'r8-1':
      generator.generateDecisionMatrixTemplate();
      generator.download('Decision_Matrix_Template.pdf');
      break;
    case 'r8-2':
      generator.generateStrategicPlanningWorkbook();
      generator.download('Strategic_Planning_Workbook.pdf');
      break;
    case 'r9-1':
      generator.generateCommitmentPlanningGuide();
      generator.download('Vision_Commitment_Guide.pdf');
      break;
    case 'r9-2':
      generator.generateLegacyBuildingWorkbook();
      generator.download('Impact_Legacy_Workbook.pdf');
      break;
    default:
      console.error('Unknown resource ID:', resourceId);
  }
};