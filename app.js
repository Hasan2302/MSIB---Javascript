import { index, store, destroy } from './controller.js';

store({ nama: 'Tambah Data 1', umur: 30, alamat: '[Jl. Tambah 1]', email: 'tambah1@example.com' });
store({ nama: 'Tambah Data 2', umur: 31, alamat: '[Jl. Tambah 2]', email: 'tambah2@example.com' });

console.log('Data setelah penambahan:');
index();

destroy(0);
console.log('Data setelah penghapusan:');
index();