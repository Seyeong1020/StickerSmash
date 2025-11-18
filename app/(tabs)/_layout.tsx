import Ionicons from '@expo/vector-icons/Ionicons';
import { Tabs } from 'expo-router';

export default function TabLayout() {
  return (
    <Tabs
        screenOptions={{
            tabBarActiveTintColor: '#ffd33d',
            headerStyle: {
                backgroundColor: '#25292e',
            },
            headerShadowVisible: false,
            headerTintColor: '#fff',
            tabBarStyle: {
                backgroundColor: '#25292e',
            },
        }}
        >
      <Tabs.Screen 
        name="index" 
        options={{ 
            title: 'Home', 
            tabBarIcon: ({color, focused}) => (
                <Ionicons name={focused ? 'home-sharp' : 'home-outline'} color={color} size={24}/>
            ),
        }} 
        />
        <Tabs.Screen 
        name="about" 
        options={{ 
            title: 'About', 
            tabBarIcon: ({color, focused}) => (
                <Ionicons name={focused ? 'information-circle' : 'information-circle-outline'} color={color} size={24}/>
            ),
        }} 
        />
    
    </Tabs>
    // <Tabs>를 리턴하면, 
// (tabs) 디렉토리 아래의 모든 스크린이 그 bottom tab navigator의 탭들로 묶이는 구조가 된다
  );
}
