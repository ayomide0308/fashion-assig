import hero from "../assets/hero.jpg";

function Hero() {
  return (
    <>
      <section
        className="relative min-h-[500px] bg-cover bg-center"
        style={{ backgroundImage: `url(${hero})` }}
      >
        <div className="absolute inset-0 bg-black/45"></div>

        <div className="relative z-10 flex min-h-[500px] items-center px-12">
          <div className="max-w-2xl text-white">
            <h2 className="text-5xl font-light">
              <span className="font-serif italic">Wholesale</span>{" "}
              marketplace
            </h2>

            <h3 className="mt-3 text-4xl font-bold">YOU CAN RELY ON</h3>

            <p className="mt-4 text-xl font-medium">
              Guiding success for every retail buyer in every stage
            </p>

            <div className="mt-8 flex items-center gap-5">
              <button className="border border-white px-12 py-3 font-semibold transition hover:bg-white hover:text-black">
                Sign Up To Shop
              </button>

              <p className="text-sm">
                Already have an account?{" "}
                <a href="#" className="font-semibold underline">
                  Sign In
                </a>
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Hero;