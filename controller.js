import users from './data.js';

const index = () => {
  users.map((user, i) => {
    console.log(`${i + 1}. ${user.nama}, ${user.umur}, ${user.alamat}, ${user.email}`);
  });
};

const store = (user) => {
  users.push(user);
};

const destroy = (index) => {
  if (index >= 0 && index < users.length) {
    users.splice(index, 1);
  } else {
    console.log('Index tidak valid');
  }
};

export { index, store, destroy };