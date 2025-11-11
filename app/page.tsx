"use client";

export default function Home() {
  return (
    <main className="relative h-screen">
      <h1>Hello world</h1>
      <button
        onClick={async() => {
          const _ =  (await import("lodash")).default;
          const users = [
            { name: "sana" },
            { name: "shadan" },
            { name: "joy" },
            { name: "yegi" }
          ];
          const sorted = _.orderBy(users, ["name"]);
          console.log(sorted);
        }}
      >
        Show
      </button>
    </main>
  );
}
