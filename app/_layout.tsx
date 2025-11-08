import { Stack } from "expo-router";
/*Stack은 스크린들을 스택 구조로 관리하여, 
사용자가 뒤로 가기 버튼을 누르면 
이전 화면으로 돌아갈 수 있게 하는 네비게이션 컨테이너*/

// 최상위 레이아웃 컴포넌트
export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{title: 'Home'}} />
      <Stack.Screen name="about" options={{title: 'About'}} />
    </Stack>
  );
}
