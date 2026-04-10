// Bu ekran devre dışı — kullanıcı girişi kaldırıldı
import { Redirect } from 'expo-router';
export default function Disabled() {
  return <Redirect href="/(tabs)" />;
}
