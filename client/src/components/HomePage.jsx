import React from "react";
import Navbar from "./Navbar";
import axios from "axios";
import { Copy, Trash, Speaker } from "lucide-react";

import { useDispatch, useSelector } from "react-redux";

import {
  setInputText,
  setOutputText,
  setLoading,
  setError,
  ClearText,
  setLanguage,
} from "../redux/slices/TranslationSlice";

const HomePage = () => {
  const dispatch = useDispatch();

  const { inputText, outputText, language, loading, error } = useSelector(
    (state) => state.translation,
  );

  // TRANSLATE
  const HandleTranslate = async () => {
    if (!inputText) return;

    try {
      dispatch(setLoading(true));

      const response = await axios.post("http://localhost:8000/translate", {
        text: inputText,
        target: language,
      });

      dispatch(setOutputText(response.data.translated_text));
    } catch (error) {
      console.error(error);

      dispatch(setError(`Translation failed: ${error.message}`));
    } finally {
      dispatch(setLoading(false));
    }
  };

  // COPY
  const HandleCopy = async () => {
    if (!outputText) return;

    try {
      await navigator.clipboard.writeText(outputText);

      alert("Copied to clipboard!");
    } catch (error) {
      console.error(error);

      alert("Failed to copy text.");
    }
  };

  // DELETE
  const HandleDelete = () => {
    dispatch(ClearText());
  };

  // SPEAK
  const HandleSpeak = () => {
    if (!outputText) return;
    speechSynthesis.cancel();
    const speech = new SpeechSynthesisUtterance(outputText);
    speech.lang = language;
    speech.rate = 1;
    speech.pitch = 1;
    speech.volume = 1;
    speechSynthesis.speak(speech);
  };

  return (
    <div className="min-h-screen w-full bg-[#1e1e1e]">
      <Navbar />

      <div className="px-4 md:px-10 py-10">
        {/* LANGUAGE SELECT */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-4 mb-8">
          <label
            htmlFor="language"
            className="text-white font-mono text-lg whitespace-nowrap"
          >
            Select Language
          </label>

          <select
            id="language"
            value={language}
            onChange={(e) => dispatch(setLanguage(e.target.value))}
            className="bg-neutral-900 text-white border border-neutral-700 rounded-xl px-4 py-2 focus:outline-none focus:border-blue-500"
          >
            <option value="hi">Hindi</option>
            <option value="mr">Marathi</option>
            <option value="sa">Sanskrit</option>
            <option value="de">German</option>
            <option value="fr">French</option>
          </select>
        </div>

        {/* MAIN GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* INPUT CARD */}
          <div className="bg-[#2e2e2e] rounded-xl p-1 h-[60vh]">
            <div className="bg-[#1e1e1e] rounded-xl h-full w-full p-5 flex flex-col gap-4">
              <h1 className="text-white text-2xl text-center font-mono">
                Input Text
              </h1>

              <textarea
                placeholder="Type your message here..."
                value={inputText}
                onChange={(e) => dispatch(setInputText(e.target.value))}
                className="flex-1 bg-neutral-900 text-white border border-neutral-700 rounded-lg p-4 resize-none focus:outline-none focus:border-blue-500"
              />

              <button
                onClick={HandleTranslate}
                className="bg-blue-600 hover:bg-blue-700 active:scale-95 transition-all rounded-xl text-white py-3 text-lg"
              >
                {loading ? "Translating..." : "Translate"}
              </button>
            </div>
          </div>

          {/* OUTPUT CARD */}
          <div className="bg-[#2e2e2e] rounded-xl p-1 h-[60vh]">
            <div className="bg-[#1e1e1e] rounded-xl h-full w-full p-5 flex flex-col gap-4 overflow-hidden">
              <h1 className="text-white text-2xl text-center font-mono">
                Translation in{" "}
                <span className="text-blue-500">{language.toUpperCase()}</span>
              </h1>

              {/* OUTPUT */}
              <div className="flex-1 bg-neutral-900 border border-neutral-700 rounded-lg p-4 overflow-auto">
                <p className="text-white leading-7">{outputText}</p>

                {error && <p className="text-red-500 mt-3">{error}</p>}
              </div>

              {/* BUTTONS */}
              <div className="flex justify-end gap-3">
                {/* DELETE */}
                <button
                  onClick={HandleDelete}
                  className="bg-red-600 hover:bg-red-700 active:scale-95 transition-all text-white p-3 rounded-xl"
                >
                  <Trash size={20} />
                </button>

                {/* COPY */}
                <button
                  onClick={HandleCopy}
                  className="bg-blue-600 hover:bg-blue-700 active:scale-95 transition-all text-white p-3 rounded-xl"
                >
                  <Copy size={20} />
                </button>

                {/* SPEAK */}
                <button
                  onClick={HandleSpeak}
                  className="bg-green-600 hover:bg-green-700 active:scale-95 transition-all text-white p-3 rounded-xl"
                >
                  <Speaker size={20} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
