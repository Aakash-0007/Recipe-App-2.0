import { useEffect, useState, useRef } from "react";
import { ChevronDown } from "lucide-react";
import pluralize from "pluralize";

export default function MealSearch({ onSearch }) {

  const [search, setSearch] = useState("");
  

  const [mode, setMode] = useState("name");
  const [menuOpen, setMenuOpen] = useState(false);

  const otherMode = mode === "name" ? "ingredients" : "name";
  const otherLabel =
    otherMode === "ingredients" ? "Search by Ingredient" : "Search by meal";

  const chevronRef = useRef(null);
  const dropdownRef = useRef(null);

  useEffect(() => {
    if (!menuOpen) return; // only listen while the menu is open

    function handleClickOutside(e) {
      const onChevron = chevronRef.current?.contains(e.target);
      const onDropdown = dropdownRef.current?.contains(e.target);

      if (!onChevron && !onDropdown) {
        setMenuOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [menuOpen]);

  async function submit() {
    // console.log("1. submit ran", search, mode);
    const term = search.trim();
    if (!term) return;
    console.log("A: calling onSearch", String(onSearch).slice(0, 120));
    await onSearch(term, mode);
    // console.log("B: onSearch finished");
    setSearch("");
    console.log("currentxx")
  }

  return (
    <>
      <div className="MealSearch">
        <div className=" flex justify-center mt-2">
          <div className="relative">
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && submit()}
              placeholder={
                mode === "name" ? "Enter a meal:" : "Enter an Ingredient:"
              }
              className=" border-2  relative"
            />

            {menuOpen && (
              <button
                onClick={() => {
                  setMode(otherMode);
                  setMenuOpen(false);
                  setSearch("");
                }}
                ref={chevronRef}
                className="cursor-pointer absolute left-0 w-full top-full z-10 border-foreground text-black border-2 border-t-0  px-2  bg-gray-300 "
              >
                {otherLabel}
              </button>
            )}
          </div>
          <button
            className="border-2 border-l-0 cursor-pointer"
            ref={dropdownRef}
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Choose search type"
            aria-expanded={menuOpen}
            title="Choose search mode"
          >
            <ChevronDown className="w-4.5 h-4.5" />
          </button>
          <button
            onClick={submit}
            className="mx-2 border-2 cursor-pointer rounded-2xl px-1"
          >
            {" "}
            Search{" "}
          </button>
        </div>
      </div>
    </>
  );
}
