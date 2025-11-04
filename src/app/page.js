export default async function Home() {
  const res = await fetch("http://localhost:3000/api/users" , { cache: "no-store" });
  const users = await res.json();
  console.log(users);
  return (
    <div>
      <h1>Home Page</h1>
      <ul>
        {users.map((user) => (
          <li key={user.id}>{user.name}</li>
        ))}
      </ul>
    </div>
  );
}
