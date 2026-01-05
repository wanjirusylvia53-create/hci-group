import { Stethoscope } from "lucide-react";
export default function Appointments() {
  return (
    <main className="bg-grey-900 my-20">
      <section className="max-w-6xl mx-auto p-10 flex items-center justify-between">
        <div className="relative w-1/2 ">
          <img
            src="doc.avif"
            className="rounded-xl shadow-lg w-full object-cover"
          />

          <div className="absolute top-1 left-2 bg-white shadow-md rounded-full px-3 py-1 flex items-center gap-2">
            <div className="h-6 rounded-full" />
            <span className="text-xs font-medium">🧑‍🤝‍🧑2.4k+ Patients</span>
          </div>
          <div className="absolute bottom-4 left-4 bg-white p-3 shadow-md rounded-xl items-center flex gap-2">
            <div className="h-10 rounded-xl" />
            <div className="justify-between">
              <h3 className="font-semibold text-gray-800 flex ">
                <Stethoscope className="text-xs " />
                <p>
                  DAK<span className=" text-red-300 ">TARI</span>
                </p>
              </h3>
              <p className="text-sm text-gray-800 flex ">
                <span>📞+(254) 710-839-980 </span>
              </p>
              <p className="text-sm text-gray-800"> 📩daktari@gmail.com</p>
            </div>
          </div>
        </div>

        <div className="w-1/2 pl-12">
          <h1 className="text-4xl font-bold text-blue-800/80 leading-snug">
            Book Your Appointment Today <br /> for Expert Care
          </h1>
          <p className="text-grey-600 mt-4">
            Schedule your appointment today with our expert doctors for
            personalized, compassionate and high-quality care.
          </p>
          <button className="mt-6 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-full font-medium shadow-md">
            Book Appointment
          </button>
        </div>
      </section>
    </main>
  );
}
