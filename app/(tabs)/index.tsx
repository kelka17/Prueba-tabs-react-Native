import React, { createContext, useContext, useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

const TabsContext = createContext({
  valor: "",
  setValor: (v: string) => {},
});

const Tabs = ({ children, valorInicial }: any) => {
  const [valor, setValor] = useState(valorInicial);

  return (
    <TabsContext.Provider value={{ valor, setValor }}>
      <View style={styles.contenedor}>{children}</View>
    </TabsContext.Provider>
  );
};

const Lista = ({ children }: any) => {
  return <View style={styles.lista}>{children}</View>;
};

const Opcion = ({ children, valor }: any) => {
  const { valor: valorActivo, setValor } = useContext(TabsContext);
  const estaActiva = valorActivo === valor;

  return (
    <TouchableOpacity
      onPress={() => setValor(valor)}
      style={[styles.opcion, estaActiva && styles.opcionActiva]}
    >
      <Text style={[styles.textoOpcion, !estaActiva && { color: "gray" }]}>
        {children}
      </Text>
    </TouchableOpacity>
  );
};

const Contenido = ({ children, valor }: any) => {
  const { valor: valorActivo } = useContext(TabsContext);
  if (valorActivo !== valor) return null;
  return <View style={styles.contenido}>{children}</View>;
};

export default function TabScreen() {
  return (
    <Tabs valorInicial="inicio">
      <Lista>
        <Opcion valor="inicio">Home</Opcion>
        <Opcion valor="configuracion">Setting</Opcion>
        <Opcion valor="perfil">Profile</Opcion>
      </Lista>

      <Contenido valor="inicio">
        <Text>Contenido A</Text>
      </Contenido>

      <Contenido valor="configuracion">
        <Text>Contenido B</Text>
      </Contenido>

      <Contenido valor="perfil">
        <Text>Contenido C</Text>
      </Contenido>
    </Tabs>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    flex: 1,
    marginTop: 50,
  },
  lista: {
    flexDirection: "row",
    borderBottomWidth: 1,
    borderColor: "#ccc",
  },
  opcion: {
    flex: 1,
    padding: 10,
    alignItems: "center",
  },
  opcionActiva: {
    borderBottomWidth: 2,
    borderColor: "blue",
  },
  textoOpcion: {
    fontWeight: "bold",
    color: "blue",
  },
  contenido: {
    padding: 20,
  },
});

Tabs.Lista = Lista;
Tabs.Opcion = Opcion;
Tabs.Contenido = Contenido;
