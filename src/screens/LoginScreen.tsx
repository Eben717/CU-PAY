import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, KeyboardAvoidingView, Platform, Alert } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

export default function LoginScreen({ navigation }: any) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [mfaCode, setMfaCode] = useState('');

  const handleLogin = () => {
    if (email && password && mfaCode) {
      let role = 'Auditor';
      if (email.toLowerCase().includes('approver')) role = 'Approver';
      if (email.toLowerCase().includes('finance')) role = 'Finance Manager';
      
      navigation.replace('Dashboard', { userRole: role });
    } else {
      Alert.alert('Error', 'Please enter Email, Password, and MFA code.');
    }
  };

  return (
    <LinearGradient colors={['#1e3c72', '#2a5298']} style={styles.container}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.formContainer}>
        <Text style={styles.title}>CU-PAY</Text>
        <Text style={styles.subtitle}>Secure Access Portal</Text>
        
        <TextInput 
          style={styles.input} 
          placeholder="Email Address" 
          placeholderTextColor="#aaa"
          value={email}
          onChangeText={setEmail}
          autoCapitalize="none"
        />
        <TextInput 
          style={styles.input} 
          placeholder="Password" 
          placeholderTextColor="#aaa"
          value={password}
          onChangeText={setPassword}
          secureTextEntry 
        />
        <TextInput 
          style={styles.input} 
          placeholder="MFA Token / Hash Key" 
          placeholderTextColor="#aaa"
          value={mfaCode}
          onChangeText={setMfaCode}
        />
        
        <TouchableOpacity style={styles.button} onPress={handleLogin}>
          <Text style={styles.buttonText}>Sign In</Text>
        </TouchableOpacity>
      </KeyboardAvoidingView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center' },
  formContainer: { padding: 30, backgroundColor: 'rgba(255,255,255,0.1)', margin: 20, borderRadius: 20 },
  title: { fontSize: 36, fontWeight: 'bold', color: '#fff', textAlign: 'center', marginBottom: 10 },
  subtitle: { fontSize: 16, color: '#e0e0e0', textAlign: 'center', marginBottom: 30 },
  input: { backgroundColor: '#fff', borderRadius: 10, padding: 15, marginBottom: 15, fontSize: 16 },
  button: { backgroundColor: '#00d2ff', padding: 15, borderRadius: 10, alignItems: 'center', marginTop: 10 },
  buttonText: { color: '#000', fontSize: 18, fontWeight: 'bold' }
});
