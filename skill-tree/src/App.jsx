import { useState } from "react";
import { motion } from "framer-motion";
import mainCatImage from "./Main cat Image.jpg";
import acceptedCatImage from "./AcceptedCat.jpg";
import rejectedCatImage from "./RejectedCat.jpg";

export default function DateAskApp() {
  const [answer, setAnswer] = useState(null);
  const [noCount, setNoCount] = useState(0);

  const handleNo = () => {
    setNoCount((count) => count + 1);
    setAnswer("no");
  };

  const handleYes = () => {
    setAnswer("yes");
  };

  const sadMessages = [
    "are you sure?",
    "really sure?",
    "are you ssuuuuuuuurrreeeeee",
    "last chance gangy",
    "I promise I won't be a wierdo",
    "PLEASE I LOVE YOU"
  ];

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-pink-200 p-6 text-center">
      <motion.img
        src={mainCatImage}
        alt="cute cat"
        className="w-48 h-48 mb-6 rounded-xl shadow-lg"
        initial={{ scale: 0.8 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.5 }}
      />

      {answer !== "yes" && (
        <h1 className="text-2xl font-semibold text-pink-700 mb-4">
          Hi Ania! Are you free this Thursday for a date?
        </h1>
      )}

      {answer !== "yes" && (
        <div className="flex gap-4">
          <button
            onClick={handleYes}
            className="bg-green-400 hover:bg-green-500 text-white px-6 py-2 rounded-xl shadow"
          >
            Yes
          </button>

          <button
            onClick={handleNo}
            className="bg-red-400 hover:bg-red-500 text-white px-6 py-2 rounded-xl shadow"
          >
            No
          </button>
        </div>
      )}

      {answer === "no" && (
        <motion.div
          className="mt-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <img
            src={rejectedCatImage}
            alt="sad cat"
            className="w-40 h-40 mx-auto mb-3"
          />
          <p className="text-pink-700 text-lg font-medium">
            {sadMessages[Math.min(noCount - 1, sadMessages.length - 1)]}
          </p>
          <p className="mt-3 text-sm text-pink-600">
            you can still change your mind!
          </p>
        </motion.div>
      )}

      {answer === "yes" && (
        <motion.div
          className="mt-6"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 120 }}
        >
          <img
            src={acceptedCatImage}
            alt="happy cat"
            className="w-44 h-44 mx-auto mb-4"
          />
          <h2 className="text-2xl font-bold text-pink-700">
            YAAAAYYYYYYYY!!!
          </h2>
          <p className="mt-2 text-pink-600">
            I can't wait to see you this Thursday at the Zoo!
            I'll pick you up at 1:30pm and we take the train there :)
          </p>

          <div className="mt-4 bg-white/60 p-4 rounded-xl shadow">
            <p className="text-sm text-pink-700 font-medium">
            Our plan:
            </p>
            <p className="text-sm text-pink-600">
              Lincoln Park Zoo (theres a petting zoo anna omg)
              <br />
              Devil Dawgs (they have elote hotdogs dude and we can add it to our list)
              <br />
              Eat/Walk on Lakefront Trail (its super pretty and it'll be sunset)
              <br />
              ***side quest***
              <br />
              Sweet Treat (because why tf not)
            </p>
          </div>
        </motion.div>
      )}
    </div>
  );
}
