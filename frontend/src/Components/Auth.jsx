import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Auth() {
  const [mode, setMode] = useState(true);
  const [role, setRole] = useState("customer");
  const navigate = useNavigate();
  const skillsList = [
    "Plumbing",
    "AC Repair",
    "Electrical Repair",
    "Appliance Repair",
    "Carpentry",
    "Painting",
  ];

  const [formdata, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    password: "",
    skills: [],
  });
  function handleChange(e) {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  return (
    <div
      className={`flex justify-center items-center p-5 ${mode ? " mt-20" : ""}`}
    >
      <div className="flex flex-col w-full max-w-md gap-3 shadow-2xl p-3 rounded-lg">
        <div className="flex flex-col gap-2">
          <h2 className="text-center text-sm font-semibold text-gray-600">
            {!mode ? " Register As" : "Login As"}
          </h2>

          <div className="flex bg-gray-100 p-1 rounded-xl gap-1">
            <button
              type="button"
              onClick={() => setRole("customer")}
              className={`flex-1 py-3 rounded-lg font-medium transition-all ${
                role === "customer"
                  ? "bg-white text-blue-700 shadow"
                  : "text-gray-500 hover:text-gray-800"
              }`}
            >
              <div className="flex flex-col items-center gap-1">
                <span>👤</span>
                <span>Customer</span>
              </div>
            </button>

            <button
              type="button"
              onClick={() => setRole("technician")}
              className={`flex-1 py-3 rounded-lg font-medium transition-all ${
                role === "technician"
                  ? "bg-white text-blue-700 shadow"
                  : "text-gray-500 hover:text-gray-800"
              }`}
            >
              <div className="flex flex-col items-center gap-1">
                <span>🔧</span>
                <span>Technician</span>
              </div>
            </button>
          </div>
        </div>
        <div>
          <div>
            {mode ? (
              <h1 className="text-center text-blue-900">Login</h1>
            ) : (
              <h1 className="text-center text-blue-900">Register</h1>
            )}
          </div>
          <div>
            <form
              className="flex flex-col gap-2 "
              onSubmit={(e) => {
                e.preventDefault();

                if (mode) {
                  navigate("/home");
                } else {
                  console.log("Registration successful");
                }
              }}
            >
              {mode ? (
                ""
              ) : (
                <div>
                  <label>
                    <input
                      className="w-full border rounded-md p-2 outline-none"
                      name="name"
                      type="text"
                      placeholder="Enter You name"
                      value={formdata.name}
                      onChange={handleChange}
                    />
                  </label>
                </div>
              )}
              <div>
                <label>
                  <input
                    className="w-full border rounded-md p-2 outline-none"
                    name="email"
                    type="email"
                    placeholder="Enter your email"
                    value={formdata.email}
                    onChange={handleChange}
                  />
                </label>
              </div>
              {mode ? (
                ""
              ) : (
                <div>
                  <label>
                    <input
                      className="w-full border rounded-md p-2 outline-none"
                      name="phone"
                      type="number"
                      placeholder="Enter your mobile Number"
                      value={formdata.phone}
                      onChange={handleChange}
                    />
                  </label>
                </div>
              )}
              {mode ? (
                ""
              ) : (
                <div>
                  <label>
                    <input
                      className="w-full border rounded-md p-2 outline-none"
                      name="address"
                      type="text"
                      placeholder="Enter Your Address"
                      value={formdata.address}
                      onChange={handleChange}
                    />
                  </label>
                </div>
              )}
              <div>
                <label>
                  <input
                    className="w-full border rounded-md p-2 outline-none"
                    name="password"
                    type="Password"
                    placeholder="Enter your Password"
                    value={formdata.password}
                    onChange={handleChange}
                  />
                </label>
              </div>
              <div>
                {!mode && role === "technician" && (
                  <div>
                    <h3>Select Your Skills</h3>

                    {skillsList.map((skill) => (
                      <label key={skill} className="flex gap-2">
                        <input
                          type="checkbox"
                          value={skill}
                          checked={formdata.skills.includes(skill)}
                          onChange={(e) => {
                            const { checked, value } = e.target;

                            setFormData((prev) => ({
                              ...prev,
                              skills: checked
                                ? [...prev.skills, value]
                                : prev.skills.filter((s) => s !== value),
                            }));
                          }}
                        />
                        {skill}
                      </label>
                    ))}
                  </div>
                )}
              </div>
              <div>
                {!mode && role === "technician" && (
                  <div className="flex flex-col gap-1">
                    <label htmlFor="experience">Select Your Experience</label>

                    <select
                      name="experience"
                      id="experience"
                      value={formdata.experience}
                      onChange={handleChange}
                      className="border rounded-md p-2"
                    >
                      <option value="">Select Experience</option>
                      <option value="Fresher">Fresher</option>
                      <option value="1-2 years">1-2 Years</option>
                      <option value="3-5 years">3-5 Years</option>
                      <option value="5-10 years">5-10 Years</option>
                      <option value="10+ years">10+ Years</option>
                    </select>
                  </div>
                )}
              </div>
              <button className="bg-blue-700 text-white rounded-md h-10 hover:bg-blue-900">
                {mode ? "Login" : "Register"}
              </button>
              <button
                type="button"
                className="text-blue-600 text-sm"
                onClick={() => setMode(!mode)}
              >
                {mode ? "create new account" : "Already have an account"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
export default Auth;
