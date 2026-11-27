export interface LoginRequest {
    email: string;
    password: string;
}

export interface RegisterRequest {
    email: string;
    nombre: string;
    apellido: string;
    password: string;
    confirmPassword: string;
    nombreRestaurante: string;
}

export interface AuthenticationResponse {
  token?: string;
  accessToken?: string;
  jwt?: string;
}