import React from "react";

const Home = () => {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <main className="flex-1">
        {/* hero section */}
        <section className="container mx-auto px-4 py-32 ">
          <div className="mx-auto max-w-4xl text-center">
            <h1 className="text-black text-6xl mb-6 font-bold ">
              A better way to track your job application
            </h1>
            <p className="text-muted-foreground mb-10 text-xl">
              capture and track your job applications in one place
            </p>
            <div className="flex flex-col items-center gap-4">
            <button className="btn">Get started</button>
            <p>Free forever. No credit card required</p>
          
          </div></div>
        </section>
      </main>
    </div>
  );
};

export default Home;
