import ApiLocal from './ApiLocal';

export interface Prodi {
  id: number;
  kode_prodi: string;
  nama_prodi: string;
}

export const GetProdi = () => {
  return ApiLocal.get('/prodi');
};
