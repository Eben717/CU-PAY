import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import BubbleButton from '../components/BubbleButton';

export default function DashboardScreen({ route, navigation }: any) {
  const { userRole } = route.params || { userRole: 'Auditor' };

  const handleSignOut = () => {
    navigation.replace('Login');
  };

  return (
    <LinearGradient colors={['#ffffff', '#e6e9f0']} style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.greeting}>Welcome,</Text>
        <Text style={styles.roleText}>{userRole}</Text>
      </View>

      <View style={styles.bubbleContainer}>
        <BubbleButton 
          title="Projects" 
          icon="folder" 
          onPress={() => console.log('Projects Clicked')} 
          delay={100}
        />
        <BubbleButton 
          title="Payment Summary" 
          icon="file-text" 
          onPress={() => console.log('Payment Summary Clicked')} 
          delay={200}
        />
        <BubbleButton 
          title="Sign-Out" 
          icon="log-out" 
          onPress={handleSignOut} 
          delay={300}
        />
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { paddingTop: 60, paddingHorizontal: 30, paddingBottom: 20 },
  greeting: { fontSize: 24, color: '#333' },
  roleText: { fontSize: 32, fontWeight: 'bold', color: '#1e3c72' },
  bubbleContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', gap: 30 }
});
