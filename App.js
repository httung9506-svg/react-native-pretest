
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet
} from 'react-native';

export default function App() {
  const [inputText, setInputText] = useState('');
  const [savedText, setSavedText] = useState('Chưa lưu nội dung');

  const handleSave = () => {
    const content = inputText.trim();

    if (content.length === 0) {
      return;
    }

    setSavedText('Nội dung đã lưu: ' + content);
  };

  const handleClear = () => {
    setInputText('');
    setSavedText('Chưa lưu nội dung');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Ghi nhớ nhanh</Text>

      <TextInput
        style={styles.input}
        placeholder="Nhập nội dung cần ghi nhớ..."
        value={inputText}
        onChangeText={setInputText}
        multiline
      />

      <View style={styles.buttons}>
        <TouchableOpacity
          style={styles.button}
          onPress={handleSave}
        >
          <Text style={styles.buttonText}>Lưu</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.button}
          onPress={handleClear}
        >
          <Text style={styles.buttonText}>Xóa</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.result}>{savedText}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    paddingTop: 60,
    backgroundColor: '#FFFFFF',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#000000',
    marginBottom: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: '#999999',
    borderRadius: 6,
    padding: 12,
    height: 120,
    textAlignVertical: 'top',
    fontSize: 16,
  },
  buttons: {
    flexDirection: 'row',
    marginTop: 15,
    gap: 10,
  },
  button: {
    flex: 1,
    backgroundColor: '#333333',
    padding: 12,
    borderRadius: 6,
    alignItems: 'center',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  result: {
    marginTop: 20,
    fontSize: 16,
    color: '#000000',
  },
});
