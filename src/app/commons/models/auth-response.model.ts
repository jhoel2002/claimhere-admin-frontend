import { DataUsuario } from "./data-usuario.model";

export interface AuthResponse {
  token: string;
  user: DataUsuario;
}
