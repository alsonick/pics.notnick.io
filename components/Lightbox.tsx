import { Picture as P } from "../types/picture";
import { FiX, FiDownload } from "react-icons/fi";
import { saveAs } from "file-saver";
import { Picture } from "./Picture";
import { Button } from "./Button";
import { useEffect } from "react";

interface Props {
  picture?: P | undefined;
  close: () => void;
  opened: boolean;
}

export const Lightbox = ({ picture, close, opened }: Props) => {
  useEffect(() => {
    if (!opened) {
      return;
    }

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        close();
      }
    };

    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = "unset";
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [opened, close]);

  return (
    <div
      className={`fixed inset-0 z-20 transition-[visibility] duration-300 ${
        opened ? "visible" : "invisible"
      }`}
      role="dialog"
      aria-modal="true"
      aria-label="Picture viewer"
    >
      <div
        className={`absolute inset-0 bg-zinc-900/50 backdrop-blur-lg transition-opacity duration-300 ${
          opened ? "opacity-100" : "opacity-0"
        }`}
      />
      <div
        className={`relative flex h-full items-center justify-center p-4 transition duration-300 ease-out sm:p-8 ${
          opened ? "scale-100 opacity-100" : "scale-90 opacity-0"
        }`}
        // Only clicks on the empty space around the picture close the viewer.
        onClick={(e) => {
          if (e.target === e.currentTarget) {
            close();
          }
        }}
      >
        {picture ? (
          <div className="flex max-h-full max-w-full flex-col items-center gap-4">
            <Picture
              key={picture.path}
              description={picture.description}
              path={picture.path}
            />

            <Button
              onClick={() => {
                const url = picture.path;
                saveAs(url, url.slice(6));
              }}
            >
              <FiDownload className="text-base" />
              Download
            </Button>
          </div>
        ) : null}

        <button
          className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center
          rounded-full bg-white/90 text-zinc-700 shadow-md transition duration-300
          hover:bg-white hover:text-black"
          onClick={close}
          title="Close"
          aria-label="Close"
        >
          <FiX className="text-xl" />
        </button>
      </div>
    </div>
  );
};
