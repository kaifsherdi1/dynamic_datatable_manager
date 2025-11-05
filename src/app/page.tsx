import UserTable from "@/components/UserTable";

export const metadata = {
  title: "App",
};

export default function Page() {
  return (
    <main style={{ padding: 16 }}>
      <UserTable />
    </main>
  );
}
