// frontend/QuestionScreen.js

import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';

const QuestionScreen = ({ question, onNext }) => {
  const [answer, setAnswer] = useState('');

  return (
    <View style={styles.container}>
      <Text style={styles.questionText}>{question}</Text>
      <TextInput
        style={styles.input}
        onChangeText={setAnswer}
        value={answer}
        multiline
        placeholder="Type your answer here..."
      />
      <Button
        title="Next"
        onPress={() => onNext(answer)}
        disabled={!answer.trim()}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
    backgroundColor: '#f8f8f8',
  },
  questionText: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  input: {
    height: 150,
    borderColor: 'gray',
    borderWidth: 1,
    borderRadius: 10,
    padding: 15,
    marginBottom: 20,
    backgroundColor: '#fff',
    fontSize: 16,
  },
});

export default QuestionScreen;