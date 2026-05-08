import { StyleSheet, ImageBackground, TouchableOpacity, Text, View, Dimensions } from 'react-native';
import { router } from 'expo-router';

const { width, height } = Dimensions.get('window');

export default function HomeScreen() {
  return (
    <ImageBackground
      source={require('../../assets/images/fondo.jpg')}
      style={styles.background}
      resizeMode="cover"
    >
      <View style={styles.container}>

        <Text style={styles.titulo} allowFontScaling={false}>
          LOCALIZACIÓN APP
        </Text>

        <TouchableOpacity
          style={styles.button}
          onPress={() => router.push('/mapa')}
          activeOpacity={0.8}
        >
          <Text
            style={styles.buttonText}
            allowFontScaling={false}
            numberOfLines={1}
            adjustsFontSizeToFit
            minimumFontScale={0.5}
          >
            Inicio
          </Text>
        </TouchableOpacity>

      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 30,
    gap: 24,
  },
  titulo: {
    fontSize: width * 0.07,   // ← tamaño relativo a la pantalla
    fontWeight: 'bold',
    color: 'white',
    textAlign: 'center',
    letterSpacing: 1.5,
    textShadowColor: 'rgba(0,0,0,0.8)',
    textShadowOffset: { width: 1, height: 2 },
    textShadowRadius: 6,
  },
  button: {
    backgroundColor: 'rgba(255, 255, 255, 0.88)',
    paddingVertical: height * 0.018,  // ← relativo a la altura
    width: width * 0.55,              // ← relativo al ancho
    borderRadius: 12,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    fontSize: width * 0.055,   // ← relativo a la pantalla
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
  },
});