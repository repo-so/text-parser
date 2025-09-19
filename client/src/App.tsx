import { useEffect, useState } from 'react';

interface MessageResponse {
  message: string;
}

const App = () => {
  const [output, setOutput] = useState<MessageResponse | null>(null);

  useEffect(() => {
    const fetchUsers = async () => {
    
      try {
        const res = await fetch("http://localhost:5000/first");
        if (!res.ok) throw new Error("Failed to fetch");
        const data: MessageResponse = await res.json();
        setOutput(data);
      } catch (error) {
        console.error("Error loading users:", error);
      }
    };
    fetchUsers();
  }, []);

  return (
    <div>
      <h1>Vite + React + TypeScript</h1>
      {output ? <p>{output.message}</p> : <p>Loading...</p>}
    </div>
  );
};

export default App;
