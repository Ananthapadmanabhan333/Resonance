// frontend/App.js

import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import QuestionScreen from './QuestionScreen';

const App = () => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);

  const questions = [
    "Think back to your first big crush. What was it about them that you couldn't stop thinking about?",
    "Describe a past relationship that felt the most fulfilling. What made it so special?",
    "When you feel most authentically yourself, what are you doing?",
  ];

  const handleNext = async (answer) => {
    if (!answer) return;

    const currentQuestion = questions[currentQuestionIndex];
    
    try {
      // Define the backend URL
      const backendUrl = 'http://localhost:3000/api/answers';

      const response = await fetch(backendUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ question: currentQuestion, answer: answer }),
      });

      const data = await response.json();

      if (response.ok) {
        console.log('Server response:', data);
        // Move to the next question
        if (currentQuestionIndex < questions.length - 1) {
          setCurrentQuestionIndex(currentQuestionIndex + 1);
        } else {
          // All questions answered, show a completion message
          alert("All questions answered! Thank you for your input.");
        }
      } else {
        alert(data.error || 'Something went wrong.');
      }
    } catch (error) {
      console.error('Failed to send data:', error);
      alert('Could not connect to the server.');
    }
  };

  if (currentQuestionIndex >= questions.length) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>All Done!</Text>
        <Text style={styles.subtitle}>Thank you for helping us build your Relationship Archetype.</Text>
      </View>
    );
  }

  return (
    <QuestionScreen
      question={questions[currentQuestionIndex]}
      onNext={handleNext}
    />
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#f8f8f8',
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 18,
    textAlign: 'center',
  },
});

export default App;