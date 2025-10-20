export interface AuthUser {
  id: number;
  username: string;
  email?: string | null; // ← hacerlo opcional (o permitir null)
}

export interface LoginResponse {
  token: string;
  user: AuthUser;
}

export interface Contact {
  id: number;
  nombre: string;
  apellido: string;
  telefono: string;
  email?: string | null;
  direccion?: string | null;
  favorito: boolean;
  creadoEn?: string;
  userId?: number | null;
}
