# 🧩 Prueba Técnica – Componente de Tabs

## 🎯 Objetivo

Implementar un componente de pestañas reutilizable (`<Tabs>`) con subcomponentes declarativos:  
`<List>`, `<Option>` y `<Content>`.

El componente debe permitir alternar entre distintas secciones de contenido, de forma similar a un sistema de pestañas.

---

## 🧱 Uso esperado

El componente debe poder usarse de la siguiente forma:

```jsx
<Tabs initialValue="home">
  <List>
    <Option value="home">Home</Option>
    <Option value="settings">Settings</Option>
    <Option value="profile">Profile</Option>
  </List>

  <Content value="home">contenido a</Content>
  <Content value="settings">contenido b</Content>
  <Content value="profile">contenido c</Content>
</Tabs>
