interface User {
  email: string;
  id: number;
  name: string;
  phone: string;
  username: string;
  website: string;
  company: Company;
  address: Address;
}

interface Company {
  bs: string;
  catchPhrase: string;
  name: string;
}

interface Address {
  city: string;
  geo: Geo;
  street: string;
  suite: string;
  zipcode: string;
}
interface Geo {
  lat: string;
  lng: string;
}

// const fetchUsers = async (): Promise<User[]> => {
//   const response = await fetch('https://jsonplaceholder.typicode.com/users');
//   const data = await response.json();
//   return data;
// };

// fetchUsers().then((users) => console.log(users));


import axios from "axios";

// const fetchUsers = async (): Promise<User[]> => {
//   const response = await axios.get<User[]>("https://jsonplaceholder.typicode.com/users");
//   return response.data;
// };

// const getUsers = async () => {
//   const users = await fetchUsers();
//   console.log(users);
// };

// getUsers();


const fetchUser = async (userId: number): Promise<User> => {
  const response = await axios.get<User>(`https://jsonplaceholder.typicode.com/users/${userId}`);
  return response.data;
};

const getUserName = async (id: number) => {
  const user = await fetchUser(id);
  console.log(user.name);
};

getUserName(1);
