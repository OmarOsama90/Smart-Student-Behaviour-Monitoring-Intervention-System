/**
 * Help Page Mock Data
 * Provides FAQ and hero section data for the help page
 */

export const helpMockData = {
  hero: {
    title: "How can we help you?",
    subtitle: "Find answers to common questions about using the Student Behavior Dashboard",
    note: "Can't find what you're looking for? Contact support at support@school.edu",
  },
  search: {
    placeholder: "Search FAQs...",
  },
  faqs: [
    {
      id: "1",
      question: "What is the Student Behavior Dashboard?",
      answer: "The Student Behavior Dashboard is a comprehensive tool designed to help educators track, analyze, and manage student behavior patterns. It provides insights into disciplinary incidents, attendance, and behavioral trends to support better student outcomes.",
    },
    {
      id: "2",
      question: "How do I add a new student to the system?",
      answer: "Navigate to the Students page and click the 'Add Student' button. Fill in the required information including student ID, name, grade level, and other relevant details. Once submitted, the student will appear in your student list.",
    },
    {
      id: "3",
      question: "How do I record a behavior incident?",
      answer: "Go to a student's profile and click on the 'Add Incident' button in the Behavior section. Enter the incident details, including the date, type of behavior, and any notes. You can also assign it to a specific behavior category for better tracking.",
    },
    {
      id: "4",
      question: "What do the different risk levels mean?",
      answer: "Risk levels indicate the severity of behavioral concerns: Low (minimal issues), Medium (moderate concerns requiring monitoring), and High (serious concerns requiring immediate intervention).",
    },
    {
      id: "5",
      question: "How do I generate a behavior report?",
      answer: "In the clustering or student profile view, click the 'Generate Report' button. Select the date range and specific metrics you want to include. The report will be generated as a PDF that you can download or share.",
    },
    {
      id: "6",
      question: "Can I customize behavior categories?",
      answer: "Yes! Go to Settings > Behavior Management to create custom behavior categories and rules. You can define consequences, severity levels, and other parameters specific to your school's discipline policy.",
    },
    {
      id: "7",
      question: "How is student clustering determined?",
      answer: "The system uses AI-powered analysis to group students into clusters based on similar behavior patterns. This helps identify trends and allows for targeted interventions for groups with similar needs.",
    },
    {
      id: "8",
      question: "How do I change my password?",
      answer: "Go to Settings > Account and click 'Change Password'. Enter your current password, then your new password (twice for confirmation). Your password will be updated immediately.",
    },
  ],
};
