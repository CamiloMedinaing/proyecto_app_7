import { useState } from 'react';
import { StyleSheet, View, TouchableOpacity, Text, TextInput } from 'react-native';
import MapView, { Marker, Region } from 'react-native-maps';
import { router } from 'expo-router';

const LUGARES: Record<string, Region & { titulo: string; descripcion: string }> = {
  'centro': {
    latitude: 4.5981,
    longitude: -74.0761,
    latitudeDelta: 0.01,
    longitudeDelta: 0.01,
    titulo: 'Centro Histórico',
    descripcion: 'La Candelaria, Bogotá',
  },
  'usaquen': {
    latitude: 4.6973,
    longitude: -74.0318,
    latitudeDelta: 0.01,
    longitudeDelta: 0.01,
    titulo: 'Usaquén',
    descripcion: 'Norte de Bogotá',
  },
  'chapinero': {
    latitude: 4.6351,
    longitude: -74.0651,
    latitudeDelta: 0.01,
    longitudeDelta: 0.01,
    titulo: 'Chapinero',
    descripcion: 'Zona rosa de Bogotá',
  },
  'suba': {
    latitude: 4.7417,
    longitude: -74.0833,
    latitudeDelta: 0.01,
    longitudeDelta: 0.01,
    titulo: 'Suba',
    descripcion: 'Localidad de Suba',
  },
};

const BOGOTA_INICIAL: Region = {
  latitude: 4.7110,
  longitude: -74.0721,
  latitudeDelta: 0.1,
  longitudeDelta: 0.1,
};

export default function MapaScreen() {
  const [busqueda, setBusqueda] = useState('');
  const [region, setRegion] = useState<Region>(BOGOTA_INICIAL);
  const [marcador, setMarcador] = useState<{ coordinate: { latitude: number; longitude: number }; titulo: string; descripcion: string } | null>(null);
  const [error, setError] = useState('');

  const buscar = () => {
    const clave = busqueda.toLowerCase().trim();
    const resultado = LUGARES[clave];

    if (resultado) {
      const { titulo, descripcion, ...regionData } = resultado;
      setRegion(regionData);
      setMarcador({
        coordinate: { latitude: resultado.latitude, longitude: resultado.longitude },
        titulo,
        descripcion,
      });
      setError('');
    } else {
      setError('Lugar no encontrado. Prueba: centro, usaquen, chapinero, suba');
    }
  };

  return (
    <View style={styles.container}>

      {/* Mapa */}
      <MapView
        style={styles.map}
        region={region}
      >
        {marcador && (
          <Marker
            coordinate={marcador.coordinate}
            title={marcador.titulo}
            description={marcador.descripcion}
          />
        )}
      </MapView>

      {/* Buscador */}
      <View style={styles.buscadorContainer}>
        <TextInput
          style={styles.input}
          placeholder="Buscar lugar en Bogotá..."
          placeholderTextColor="#999"
          value={busqueda}
          onChangeText={setBusqueda}
          onSubmitEditing={buscar}
          returnKeyType="search"
        />
        <TouchableOpacity style={styles.botonBuscar} onPress={buscar}>
          <Text style={styles.botonBuscarTexto}>🔍</Text>
        </TouchableOpacity>
      </View>

      {/* Error */}
      {error ? (
        <View style={styles.errorContainer}>
          <Text style={styles.errorTexto}>{error}</Text>
        </View>
      ) : null}

      {/* Botón volver */}
      <TouchableOpacity style={styles.botonVolver} onPress={() => router.back()}>
        <Text style={styles.botonVolverTexto}>← Volver</Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  map: {
    flex: 1,
    width: '100%',
  },
  buscadorContainer: {
    position: 'absolute',
    top: 55,
    left: 16,
    right: 16,
    flexDirection: 'row',
    backgroundColor: 'white',
    borderRadius: 12,
    elevation: 6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.25,
    shadowRadius: 5,
    overflow: 'hidden',
  },
  input: {
    flex: 1,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 15,
    color: '#333',
  },
  botonBuscar: {
    paddingHorizontal: 16,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f0f0f0',
  },
  botonBuscarTexto: {
    fontSize: 18,
  },
  errorContainer: {
    position: 'absolute',
    top: 115,
    left: 16,
    right: 16,
    backgroundColor: 'rgba(220,50,50,0.85)',
    borderRadius: 8,
    padding: 10,
  },
  errorTexto: {
    color: 'white',
    fontSize: 13,
    textAlign: 'center',
  },
  botonVolver: {
    position: 'absolute',
    bottom: 40,
    alignSelf: 'center',
    backgroundColor: 'rgba(255,255,255,0.95)',
    paddingVertical: 12,
    paddingHorizontal: 32,
    borderRadius: 12,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
  },
  botonVolverTexto: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
});