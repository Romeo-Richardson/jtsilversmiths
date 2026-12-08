"use client";

import axios from "axios";

import { redirect } from "next/navigation";

import React, { useEffect, useState, useTransition } from "react";
import toast from "react-hot-toast";
import authenticationLayer from "../utils/authLayer";
import { login } from "../utils/handleLogin";

const page = () => {
  const [file, setFile] = useState<File | null>(null);

  const [isDisbled, setIsDisabled] = useState(false);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);

  const [isPending, startTransition] = useTransition();

  const [itemDetails, setItemDetails] = useState({});
  const [applicableCategories, setApplicableCategories] = useState<
    { name: string; status: boolean }[]
  >([
    { name: "Horse Bit", status: false },
    { name: "Reign Ends", status: false },
    { name: "BR-01", status: false },
    { name: "BR-03", status: false },
    { name: "BR-05", status: false },
    { name: "BR-06", status: false },
    { name: "BR-07", status: false },
    { name: "BR-08", status: false },
    { name: "BR-09", status: false },
    { name: "BR-10", status: false },
    { name: "BR-11", status: false },
    { name: "BR-12", status: false },
    { name: "BR-13", status: false },
    { name: "BR-14", status: false },
    { name: "Bit Hangers", status: false },
    { name: "Rein Chains", status: false },
    { name: "10 Inch Length", status: false },
    { name: "12 Inch Length", status: false },
    { name: "14 Inch Length", status: false },
    { name: "Mouthpiece", status: false },
    { name: "Horse Hair", status: false },
    { name: "2 Blocks", status: false },
    { name: "4 Blocks", status: false },
    { name: "6 Blocks", status: false },
    { name: "24 Inch Length", status: false },
    { name: "22 Inch Length", status: false },
    { name: "26 Inch Length", status: false },
    { name: "Barber Pole", status: false },
    { name: "Large Tassel", status: false },
    { name: "Gray", status: false },
    { name: "Brown (Sorrel)", status: false },
    { name: "White", status: false },
    { name: "Blue", status: false },
    { name: "Green", status: false },
    { name: "Pink", status: false },
    { name: "Purple", status: false },
    { name: "Red", status: false },
    { name: "Yellow", status: false },
    { name: "Solid", status: false },
    { name: "Light Shade", status: false },
    { name: "Mecates (Mane Horse Hair)", status: false },
    { name: "4 Strands", status: false },
    { name: "6 Strands", status: false },
    { name: "7 Strands", status: false },
    { name: "8  Strands", status: false },
    { name: "Bracelets", status: false },
    { name: "Jewlery", status: false },
    { name: "Earrings", status: false },
    { name: "Sets", status: false },
    { name: "Cinch", status: false },
    { name: "Fiador", status: false },
    { name: "16 Feet", status: false },
    { name: "Without Tassels", status: false },
    { name: "With 1 Tassel", status: false },
    { name: "With 2 Tassels", status: false },
    { name: "14 Feet", status: false },
    { name: "1 Strand", status: false },
    { name: "3 Strands", status: false },
    { name: "8 Feet", status: false },
    { name: "Hat Bands", status: false },
    { name: "5 Strands", status: false },
    { name: "Get Down Ropes", status: false },
    { name: "Dark Shade", status: false },
    { name: "Key Chains", status: false },
    { name: "Shoofly/Tassels", status: false },
    { name: "Roping Reins", status: false },
    { name: "Split Reins", status: false },
    { name: "Charro Reins", status: false },
    { name: "Snaffle", status: false },
    { name: "Loose Ring - One Ring", status: false },
    { name: "Loose Ring - Two Ring", status: false },
    { name: "Dee Ring - One Ring", status: false },
    { name: "Dee Ring - Two Ring", status: false },
    { name: "Low Port", status: false },
    { name: "Medium Port", status: false },
    { name: "High Port", status: false },
    { name: "Chileno Ring Bit Mouthpiece", status: false },
    { name: "Frog", status: false },
    { name: "Half Breed", status: false },
    { name: "Mona Lisa", status: false },
    { name: "Polo", status: false },
    { name: "Ported Snaffle", status: false },
    { name: "Salinas", status: false },
    { name: "Spade", status: false },
    { name: "Santa Barbara", status: false },
    { name: "Other", status: false },
    { name: "Barrettes", status: false },
    { name: "Hair Clips", status: false },
    { name: "Pony Tail Holders", status: false },
    { name: "Rein Chain S Hooks", status: false },
    { name: "Rein Chain Hooks", status: false },
    { name: "Rein Chain S Hooks", status: false },
    { name: "Misc. Bit Accessories", status: false },
    { name: "Hair Accessorie", status: false },
    { name: "Argentine Snaffles", status: false },
    { name: "Arizona Cheek", status: false },
    { name: "Baby Doll Bit", status: false },
    { name: "Calvary Pattern Shank", status: false },
    { name: "Charras", status: false },
    { name: "Chileno Ring Bit", status: false },
    { name: "Gag Snaffle", status: false },
    { name: "Las Cruces", status: false },
    { name: "Nevada", status: false },
    { name: "Number 7", status: false },
    { name: "Rod Iron Cheek (de Varilla)", status: false },
    { name: "Santa Lucia", status: false },
    { name: "Santa Paula", status: false },
    { name: "Santa Susanna", status: false },
    { name: "Sonora", status: false },
    { name: "U.S. Calvary Style", status: false },
    { name: "Acorn", status: false },
    { name: "Arrow", status: false },
    { name: "Back Bones (de Espinazo)", status: false },
    { name: "Butterfly", status: false },
    { name: "Card Suit Motiff", status: false },
    { name: "Chevron Stripes", status: false },
    { name: "Crescent Moon", status: false },
    { name: "Daisy Concho", status: false },
    { name: "Dragon Horse", status: false },
    { name: "Eagle", status: false },
    { name: "Filigree", status: false },
    { name: "Hearts", status: false },
    { name: "Horseshoe", status: false },
    { name: "Indian Head", status: false },
    { name: "Pistol Bits", status: false },
    { name: "Round Concho", status: false },
    { name: "Shield", status: false },
    { name: "Snake", status: false },
    { name: "Special Bits", status: false },
    { name: "Special Projects", status: false },
    { name: "Star", status: false },
    { name: "Sunflower (Flower)", status: false },
    { name: "Trophy (Ideal for personalizing)", status: false },
    { name: "Wagon Wheel", status: false },
    { name: "Engraved Stainless Steel", status: false },
    { name: "Engraved Steel", status: false },
    { name: "German Silver", status: false },
    { name: "Mexican Style Stainless", status: false },
    { name: "Working Horse Bits", status: false },
    { name: "Western Silver Show Bits w/ BRAND", status: false },
    { name: "Custom Western Silver Show Bits", status: false },
    { name: "8 Plait", status: false },
    { name: "12 Plait", status: false },
    { name: "16 Plait", status: false },
    { name: "Diameter 3/4", status: false },
    { name: "Diameter 5/8", status: false },
    { name: "Diameter 1/2", status: false },
    { name: "Latigo w/ Black", status: false },
    { name: "Diameter 3/8", status: false },
    { name: "Tie Down Nose Band", status: false },
    { name: "Diameter 1/4", status: false },
    { name: "Chocolate", status: false },
    { name: "Latigo", status: false },
    { name: "Rawhide", status: false },
    { name: "Black", status: false },
    { name: "Latigo w/ Rawhide", status: false },
    { name: "Western SIlver Show Bits w/o SILVER", status: false },
    { name: "Rawhide w/ Latigo", status: false },
    { name: "Rawhide w/ Black", status: false },
    { name: "Black w/ Rahide", status: false },
    { name: "Chocolate w/ Rawhide", status: false },
    { name: "Rawhide w/ Chocolate", status: false },
    { name: "Rawhide w/ Chocolate w/ Rawhide Detail", status: false },
    { name: "Rawhide w/ Chocolate w/ Turquoise", status: false },
    { name: "Rawhide w/ Chocolate w/ Red Detail", status: false },
    { name: "Rawhide w/ Black & Red Detail", status: false },
    { name: "Spacer", status: false },
    { name: "Pear + Spacer", status: false },
    { name: "Pear", status: false },
    { name: "Noseband Round", status: false },
    { name: "Noseband Flat", status: false },
    { name: "Bosals", status: false },
    { name: "Belts", status: false },
    { name: "Double Rope", status: false },
    { name: "Bosal Hanger", status: false },
    { name: "GDR & Bosal Hanger", status: false },
    { name: "Bosalitas", status: false },
    { name: "Broken Nose Bosalitas", status: false },
    { name: "Indian Hackamore", status: false },
    { name: "Bull Whip or Latigo", status: false },
    { name: "Chin Straps", status: false },
    { name: "Headstalls", status: false },
    { name: "Hondo - Rawhide", status: false },
    { name: "Quirt (Whip)", status: false },
    { name: "Rein Connectors", status: false },
    { name: "Riata", status: false },
    { name: "Reins", status: false },
    { name: "Romal Reins", status: false },
    { name: "Straps", status: false },
    { name: "Big Concho", status: false },
    { name: "Rawhide & Leather", status: false },
    { name: "Tan", status: false },
    { name: "22 Feet", status: false },
    { name: "24 Feet", status: false },
    { name: "26 Feet", status: false },
    { name: "2 Strands", status: false },
    { name: "Tassel Style 1", status: false },
    { name: "Tassel Style 2", status: false },
    { name: "Tassel Style 3", status: false },
    { name: "Tassel Style 4", status: false },
    { name: "Tassel Style 5", status: false },
    { name: "Tassel Style 6", status: false },
    { name: "Tassel Style 7", status: false },
    { name: "Tassel Style 8", status: false },
    { name: "Tassel Style 9", status: false },
    { name: "KC Style 1 (KC-16)", status: false },
    { name: "KC Style 2", status: false },
    { name: "KC Style 3", status: false },
    { name: "KC Style 4", status: false },
    { name: "KC Style 5", status: false },
    { name: "KC Style 6", status: false },
    { name: "KC Style 7", status: false },
    { name: "KC Style 8", status: false },
    { name: "KC Style 9", status: false },
    { name: "KC Style 10", status: false },
    { name: "Other Key Chains", status: false },
    { name: "Other Tassels", status: false },
    { name: "w/ Silver Ferrule", status: false },
    { name: "Rowels", status: false },
    { name: "Spur", status: false },
    { name: "Misc. Spur Accessories", status: false },
    { name: "Spur Accessories", status: false },
    { name: "Spur Best Sellers", status: false },
    { name: "Western Pleasure", status: false },
    { name: "Spurs w/o Silver", status: false },
    { name: "For Cutting Horses", status: false },
    { name: "Clover leaf rowels", status: false },
    { name: "w/ Silver on outside the points", status: false },
    { name: "w/ Silver dots on outside the points", status: false },
    { name: "w/ Chevron Stripes + matching jingle bobs", status: false },
    { name: "w/ Stripes engraved on points (w/o Silver)", status: false },
    { name: "w/ Snaps", status: false },
    { name: "w/ Rawhide Connector", status: false },
    { name: "w/ Slobber Straps", status: false },
    { name: "w/ Lots of points", status: false },
    { name: "Regular Rowels", status: false },
    { name: "Patina (Rust)", status: false },
    { name: "1 Inch", status: false },
    { name: "1 1/4 Inches", status: false },
    { name: "1 1/2 Inches", status: false },
    { name: "1 3/4 Inches", status: false },
    { name: "2 Inches", status: false },
    { name: "2 1/4 Inches", status: false },
    { name: "2 1/2 Inches", status: false },
    { name: "2 3/4 Inches", status: false },
    { name: "Spurs (By type of shank)", status: false },
    { name: "Straight (Almost none / No drop)", status: false },
    { name: "Curved Down - Quarter inch drop", status: false },
    { name: "Curved Down - Half inch drop", status: false },
    { name: "Up-Turning", status: false },
    { name: "Other Up-Turning", status: false },
    { name: "Goose Neck", status: false },
    { name: "Roping Spurs", status: false },
    { name: "DOUBLE MOUNTED", status: false },
    { name: "Custom - w/ brand etc.", status: false },
    { name: "Special", status: false },
    { name: "Tiny Bosalita", status: false },
    { name: "Tiny Tassel", status: false },
    { name: "Round", status: false },
    { name: "3 Piece Buckle Sets OV", status: false },
    { name: "3 Piece Buckle Sets OV - Heart", status: false },
    { name: "Austin Star w/ Turquoise", status: false },
    { name: "Bar Buckles", status: false },
    { name: "Concho Buckles w/ Berries", status: false },
    { name: "Heart", status: false },
    { name: "Hexagon OV", status: false },
    { name: "Laredo Center Buckle Set", status: false },
    { name: "Longhorn Brown w/ OV", status: false },
    { name: "Pico Bola", status: false },
    { name: "Santa Clara Conchos & Sets", status: false },
    { name: "Buckle Sets & Conchos", status: false },
    { name: "Buckle Sets for Hat Bands", status: false },
    { name: "Style 166", status: false },
    { name: ".925 Silver", status: false },
    { name: "Style 122-15P (San Antonio)", status: false },
    { name: "Diameter 5/16", status: false },
    { name: "Yellow", status: false },
    { name: "Silver", status: false },
    { name: "Gold", status: false },
    { name: "Silver w/ Stone", status: false },
    { name: "Silver Plated", status: false },
    { name: "Jewelers Bronze", status: false },
    { name: "Arrow Head", status: false },
    { name: "Breast Collar Concho", status: false },
    { name: "Custom Concho", status: false },
    { name: "Halter Conchos", status: false },
    { name: "Heart", status: false },
    { name: "Old West", status: false },
    { name: "Oval", status: false },
    { name: "Pico Bola Edge", status: false },
    { name: "Pico Bola with Berries", status: false },
    { name: "Round", status: false },
    { name: "Santa Clara (aka Daisy)", status: false },
    { name: "Star with Berries", status: false },
    { name: "Santa Barbara #401", status: false },
    { name: "Sonoita #400", status: false },
    { name: "Buckle Tips & Keepers", status: false },
    { name: "3/4 Inch Strap", status: false },
    { name: "5/8 Inch Strap", status: false },
    { name: "1 Inch Strap", status: false },
    { name: "1/2 Inch Strap", status: false },
    { name: "3 Piece Buckle Sets GERMAN SILVER", status: false },
    { name: "Turquoise", status: false },
    { name: "2 Piece Bar Buckle Sets", status: false },
    { name: "BAR BUCKLE", status: false },
    { name: "1/2 Inch Concho Size", status: false },
    { name: "1 Inch Concho Size", status: false },
    { name: "1-1/4 Inch Concho Size", status: false },
    { name: "1-1/2 Inch Concho Size", status: false },
    { name: "1-3/4 Inch Concho Size", status: false },
    { name: "Slotted", status: false },
    { name: "w/ Bridal Loop", status: false },
    { name: "Chicago Screw", status: false },
    { name: "Conchos", status: false },
    { name: "2 Inch Concho Size", status: false },
    { name: "Austin Star w/ Turquoise", status: false },
    { name: "Breast Collar Concho", status: false },
    { name: "Card Suit Motif", status: false },
    { name: "Custom Conchos", status: false },
    { name: "Heart", status: false },
    { name: "Letter Conchos for Belt", status: false },
    { name: "Oval", status: false },
    { name: "1 Inch Concho Size", status: false },
    { name: "1 Inch Concho Size", status: false },
    { name: "Halter Conchos", status: false },
  ]);

  const [inputOptions, setInputOptions] = useState<
    { inputLabel: string; inputName: string; value: string }[]
  >([
    {
      inputLabel: "Item Name",
      inputName: "itemName",
      value: "",
    },
    {
      inputLabel: "Item Price",
      inputName: "itemPrice",
      value: "",
    },
    {
      inputLabel: "Size Cheek",
      inputName: "sizeCheek",
      value: "",
    },
    {
      inputLabel: "Theme",
      inputName: "theme",
      value: "",
    },
    {
      inputLabel: "Style",
      inputName: "style",
      value: "",
    },
    {
      inputLabel: "Pictured With",
      inputName: "picturedWith",
      value: "",
    },
    {
      inputLabel: "Finish",
      inputName: "finish",
      value: "",
    },
    {
      inputLabel: "Mouthpiece Style",
      inputName: "mouthpieceStyle",
      value: "",
    },
    {
      inputLabel: "Mouthpiece Height",
      inputName: "mouthpieceHeight",
      value: "",
    },
    {
      inputLabel: "Copper Hood & Cricket",
      inputName: "chc",
      value: "",
    },
    {
      inputLabel: "Tongue Relief",
      inputName: "tongueRelief",
      value: "",
    },
    {
      inputLabel: "Mouthpiece Angle",
      inputName: "mouthpieceAngle",
      value: "",
    },
    {
      inputLabel: "Bit Movement",
      inputName: "bitMovement",
      value: "",
    },
    {
      inputLabel: "Bit Ends",
      inputName: "bitEnds",
      value: "",
    },
    // {
    //     inputLabel: "Item Height", inputName: "height", value: ''
    // },
    {
      inputLabel: "Size",
      inputName: "size",
      value: "",
    },
    {
      inputLabel: "Material",
      inputName: "material",
      value: "",
    },
    {
      inputLabel: "Color",
      inputName: "color",
      value: "",
    },
  ]);

  useEffect(() => {
    console.log(itemDetails);
  }, [itemDetails]);

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // console.log(formData.get('image'))
    // console.log(applicableCategories)
    // const { data } = await axios.post("/api/upload-image", formData, { headers: { 'Content-Type': 'multipart/form-data' } })
    // console.log(data)

    // inputOptions.forEach((item) => {
    //     formData.append(item.inputName, item.value)
    // })

    inputOptions.forEach((item) => {
      setItemDetails(
        (prev) => (prev = { ...prev, [item.inputName]: item.value }),
      );
    });
  };

  const postImage = async (itemDetails: any) => {
    const formData = new FormData();
    const { data } = await axios.post(
      "/api/upload-image",
      { filename: file?.name, contentType: file?.type, itemDetails },
      { headers: { "Access-Control-Allow-Origin": "*" } },
    );
    console.log(data);
    Object.entries(data.fields).forEach(([key, value]) => {
      formData.append(key, value as string);
    });
    if (file) {
      formData.append("file", file);
    }
    console.log(data.url);
    const { data: imageData } = await axios.post(data.url, formData);
    console.log(imageData);
    const { data: catData } = await axios.post("/api/update-categories", {
      categories: selectedCategories,
      name: inputOptions[0].value,
    });
    console.log(catData);
  };

  useEffect(() => {
    startTransition(async () => {
      try {
        await authenticationLayer();
      } catch {
        console.log("error");
      }
    });
  }, []);

  useEffect(() => {
    if (file) {
      toast.promise(postImage(itemDetails), {
        success: "Upload Successful",
        loading: "Uploading...",
        error: "Failed to upload",
      });
    }
  }, [itemDetails]);

  useEffect(() => {
    console.log(inputOptions);
  }, [inputOptions]);

  return (
    <>
      <div className="flex flex-col items-center justify-center">
        <fieldset className="fieldset bg-base-200 border-base-300 rounded-box  border my-4 p-4">
          <legend className="fieldset-legend">Upload new item</legend>
          <form
            className="flex flex-col gap-4 mb-6"
            onSubmit={(e) => {
              // e.preventDefault()
              // const formData = new FormData()
              // formData.append("image", file)
              // inputOptions.forEach((item) => {
              //     formData.append(item.inputName, item.value)
              // })

              // console.log(formData.get("itemPrice"))
              // submit(formData)
              setIsDisabled(true);
              submit(e);
              setIsDisabled(false);
            }}
          >
            {inputOptions.map((item, key) => {
              return (
                <div className="flex flex-col gap-2" key={key}>
                  <p>{item.inputLabel}</p>
                  <input
                    className="input w-full"
                    name={item.inputName}
                    onChange={(e) => {
                      const value = e.currentTarget.value;
                      setInputOptions((prev) => {
                        const copy = [...prev];
                        copy[copy.indexOf(item)].value = value;
                        return (prev = [...copy]);
                      });
                    }}
                    type="text"
                  />
                </div>
              );
            })}
            <div>
              <p>Applicable Categories</p>
            </div>
            <div className="flex flex-wrap gap-3">
              {applicableCategories
                .sort((a, b) =>
                  a.name.localeCompare(b.name, undefined, {
                    sensitivity: "base",
                  }),
                )
                .map((item, key) => {
                  return (
                    <span
                      className={`badge hover:cursor-pointer badge-primary ${!selectedCategories.includes(item.name) && "badge-outline"}`}
                      key={key}
                      onClick={() => {
                        if (selectedCategories.includes(item.name)) {
                          console.log("delete");
                          setSelectedCategories((catPrev) => {
                            const catCopy = [...catPrev];
                            catCopy.splice(catCopy.indexOf(item.name), 1);
                            return (catPrev = [...catCopy]);
                          });
                        } else {
                          setSelectedCategories(
                            (catPrev) => (catPrev = [...catPrev, item.name]),
                          );
                        }
                      }}
                    >
                      {item.name}
                    </span>
                  );
                })}
            </div>
            <div>
              <p>Upload Image</p>
              <input
                className="file-input file-input-primary"
                onChange={(e) => {
                  e.target.files && setFile(e.target.files[0]);
                }}
                name="image"
                type="file"
                accept="image/*"
              />
            </div>
            <button
              className="btn btn-primary"
              type="submit"
              disabled={isDisbled}
            >
              Submit
            </button>
          </form>
        </fieldset>
      </div>
    </>
  );
};

export default page;
