// This file contains the mock user data
// In a production environment, this would be stored on a server
// and accessed via an API

export interface User {
  username: string;
  password: string;
  // Keeping region for backward compatibility
  region: {
    id: number;
    name: string;
  };
  // New property for municipality-based access control
  municipio: string;
}

export const users: User[] = [
  {
    username: "chiclana",
    password: "CADvjBuqs9KGcKwd",
    region: {
      id: 1,
      name: "Chiclana de Segura"
    },
    municipio: "Chiclana de Segura"
  },
  {
    username: "santa_elena",
    password: "vrabhH7RtKQAxYTx",
    region: {
      id: 2,
      name: "Santa Elena"
    },
    municipio: "Santa Elena"
  },
  {
    username: "carboneros",
    password: "9f3eaa8wS4PYjFDu",
    region: {
      id: 3,
      name: "Carboneros"
    },
    municipio: "Carboneros"
  },
  {
    username: "admin",
    password: "wsVKYvW7y5k8a3Tz",
    region: {
      id: 0,
      name: "Todos"
    },
    municipio: "*" // Special value to indicate admin can see all municipalities
  }
];
