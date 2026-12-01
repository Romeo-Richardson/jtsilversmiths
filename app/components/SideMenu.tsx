"use client";

import React, { useState } from "react";
import NavInput from "./NavInput";
import { useMainStore } from "../utils/global";
import setQuery from "../utils/setQuery";
import { useQuery } from "@tanstack/react-query";
import { getItems } from "../utils/apiCalls";

type MenuItemType = {
  name: string;
  link: string;
  status?: boolean;
};

type ExtendedMenuItemType<T> = MenuItemType & {
  subItems?: T[];
};

type SubMenuType = MenuItemType & {
  items: ExtendedMenuItemType<MenuItemType>[];
};

const SideMenu = () => {
  const { data } = useQuery({ queryKey: ["items"], queryFn: getItems });

  const [exampleData, setExampleData] = useState<SubMenuType[]>([
    {
      name: "Horse Bits",
      link: "/",
      status: false,
      items: [
        // {
        //     name: "Western Silver Show Bits by STYLE",
        //     link: "/",
        //     subItems: [{
        //         name: "Layer 3",
        //         link: "/"
        //     }]
        // },
        {
          name: "Western Silver Show Bits by MOUTHPIECE",
          link: "/",
          subItems: [
            {
              name: `Low Port`,
              link: "/",
            },
            {
              name: `Medium Port`,
              link: "/",
            },
            {
              name: `High Port`,
              link: "/",
            },
            {
              name: `Chileno Ring Bit Mouthpiece`,
              link: "/",
            },
            {
              name: `Frog`,
              link: "/",
            },
            {
              name: `Half Breed`,
              link: "/",
            },
            {
              name: `Mona Lisa`,
              link: "/",
            },
            {
              name: `Polo`,
              link: "/",
            },
            {
              name: `Ported Snaffle`,
              link: "/",
            },
            {
              name: "Snaffle",
              link: "/",
            },
            {
              name: `Salinas`,
              link: "/",
            },
            {
              name: `Spade`,
              link: "/",
            },
            {
              name: `Other (All)`,
              link: "/",
            },
          ],
        },
        {
          name: "Western Silver Show Bits by STYLE",
          link: "/",
          subItems: [
            {
              name: `Argentine Snaffles`,
              link: "/",
            },
            {
              name: `Arizona Cheek`,
              link: "/",
            },
            {
              name: `Baby Doll Bit`,
              link: "/",
            },
            {
              name: `Big Concho`,
              link: "/",
            },
            {
              name: `Calvary Pattern Shank`,
              link: "/",
            },
            {
              name: `Charras`,
              link: "/",
            },
            {
              name: `Chileno Ring Bit Mouthpiece`,
              link: "/",
            },
            {
              name: `Gag Snaffle`,
              link: "/",
            },
            {
              name: `Las Cruces`,
              link: "/",
            },
            {
              name: "Nevada",
              link: "/",
            },
            {
              name: `Number 7`,
              link: "/",
            },
            {
              name: `Rod Iron Cheek (de Varilla)`,
              link: "/",
            },
            {
              name: `Santa Barbara`,
              link: "/",
            },
            {
              name: `Santa Lucia`,
              link: "/",
            },
            {
              name: `Santa Paula`,
              link: "/",
            },
            {
              name: `Santa Susanna`,
              link: "/",
            },
            {
              name: `Sonora`,
              link: "/",
            },
            {
              name: `U.S. Calvary Style`,
              link: "/",
            },
          ],
        },
        {
          name: "Western Silver Show Bits by THEME",
          link: "/",
          subItems: [
            {
              name: `Acorn`,
              link: "/",
            },
            {
              name: `Arrow`,
              link: "/",
            },
            {
              name: `Back bones (de Espinazo)`,
              link: "/",
            },
            {
              name: `Butterfly`,
              link: "/",
            },
            {
              name: `Card Suit Motiff`,
              link: "/",
            },
            {
              name: `Chevron Stripes`,
              link: "/",
            },
            {
              name: `Crescent Moon`,
              link: "/",
            },
            {
              name: `Daisy Concho`,
              link: "/",
            },
            {
              name: `Dragon Horse`,
              link: "/",
            },
            {
              name: "Eagle",
              link: "/",
            },
            {
              name: `Filigree`,
              link: "/",
            },
            {
              name: `Hearts`,
              link: "/",
            },
            {
              name: `Horseshoe`,
              link: "/",
            },
            {
              name: `Indian Head`,
              link: "/",
            },
            {
              name: `Pistol Bits`,
              link: "/",
            },
            {
              name: `Round Concho`,
              link: "/",
            },
            {
              name: `Shield`,
              link: "/",
            },
            {
              name: `Snake`,
              link: "/",
            },
            {
              name: `Special Bits`,
              link: "/",
            },
            {
              name: `Special Projects`,
              link: "/",
            },
            {
              name: `Star`,
              link: "/",
            },
            {
              name: `Sunflower (Flower)`,
              link: "/",
            },
            {
              name: `Trophy (Ideal for personalizing)`,
              link: "/",
            },
            {
              name: `Wagon Wheel`,
              link: "/",
            },
          ],
        },
        {
          name: "Western Silver Show Bits w/ BRAND",
          link: "/",
        },
        {
          name: "Custom Western Silver Show Bits",
          link: "/",
        },
        {
          name: "Western Silver Show Bits w/o SILVER",
          link: "/",
          subItems: [
            {
              name: `Engraved Stainless Steel`,
              link: "/",
            },
            {
              name: `Engraved Steel`,
              link: "/",
            },
            {
              name: `German Silver`,
              link: "/",
            },
            {
              name: `Mexican Style Stainless`,
              link: "/",
            },
            {
              name: `Working Horse Bits`,
              link: "/",
            },
          ],
        },
      ],
    },
    {
      name: "Horse Bit Accessories",
      link: "/",
      items: [
        {
          name: "Misc. Bit Accessories",
          link: "/",
          subItems: [
            {
              name: "Rein Chain Swivels",
              link: "/",
            },
            {
              name: "Rein Chain S Hooks",
              link: "/",
            },
            {
              name: "Rein Chain Hooks",
              link: "/",
            },
          ],
        },
        {
          name: "Bit Hangers",
          link: "/",
        },
        {
          name: "Rein Ends",
          link: "/",
        },
        {
          name: "Rein  Chains",
          link: "/",
          subItems: [
            {
              name: "BR-01",
              link: "/",
            },
            {
              name: "BR-03",
              link: "/",
            },
            {
              name: "BR-05",
              link: "/",
            },
            {
              name: "BR-06",
              link: "/",
            },
            {
              name: "BR-07",
              link: "/",
            },
            {
              name: "BR-08",
              link: "/",
            },
            {
              name: "BR-09",
              link: "/",
            },
            {
              name: "BR-10",
              link: "/",
            },
            {
              name: "BR-11",
              link: "/",
            },
            {
              name: "BR-12",
              link: "/",
            },
            {
              name: "BR-13",
              link: "/",
            },
            {
              name: "BR-14",
              link: "/",
            },
          ],
        },
      ],
    },
    {
      name: "Mouthpieces",
      link: "/",
      status: false,
      items: [
        {
          name: `Low Port`,
          link: "/",
        },
        {
          name: `Medium Port`,
          link: "/",
        },
        {
          name: `High Port`,
          link: "/",
        },
        {
          name: `Chileno Ring Bit Mouthpiece`,
          link: "/",
        },
        {
          name: `Frog`,
          link: "/",
        },
        {
          name: `Half Breed`,
          link: "/",
        },
        {
          name: `Mona Lisa`,
          link: "/",
        },
        {
          name: `Polo`,
          link: "/",
        },
        {
          name: `Ported Snaffle`,
          link: "/",
        },
        {
          name: "Snaffle",
          link: "/",
        },
        {
          name: `Salinas`,
          link: "/",
        },
        {
          name: `Spade`,
          link: "/",
        },
        {
          name: `Other`,
          link: "/",
        },
        {
          name: `All`,
          link: "/",
        },
      ],
    },
    {
      name: "Snaffles",
      link: "/",
      items: [
        {
          name: "Loose Ring - One Ring",
          link: "/",
        },
        {
          name: "Loose Ring - Two Ring",
          link: "/",
        },
        {
          name: "Dee Ring - One Ring",
          link: "/",
        },
        {
          name: "Dee Ring - Two Ring",
          link: "/",
        },
      ],
    },
    {
      name: "Hair Accessories",
      link: "/",
      items: [
        {
          name: "Barrettes",
          link: "/",
        },
        {
          name: "Hair Clips",
          link: "/",
        },
        {
          name: "Pony Tail Holders",
          link: "/",
        },
        {
          name: "Combs",
          link: "/",
        },
      ],
    },
    {
      name: "Horse Hair",
      link: "/",
      items: [
        {
          name: "Hat Bands",
          link: "/",
          subItems: [
            {
              name: "2 Strands",
              link: "Hat Bands",
            },
            {
              name: "3 Strands",
              link: "Hat Bands",
            },
            {
              name: "4 Strands",
              link: "Hat Bands",
            },
            {
              name: "5 Strands",
              link: "Hat Bands",
            },
            {
              name: "6 Strands",
              link: "Hat Bands",
            },
            {
              name: "7 Strands",
              link: "Hat Bands",
            },
          ],
        },
        {
          name: "Cinch",
          link: "/",
        },
        {
          name: "Fiador",
          link: "/",
        },
        {
          name: "Reins",
          link: "/",
          subItems: [
            {
              name: "Roping Reins",
              link: "",
            },
            {
              name: "Split Reins",
              link: "",
            },
          ],
        },
        {
          name: "Get Down Ropes",
          link: "/",
          subItems: [
            {
              name: "16 Feet",
              link: "/",
            },
            {
              name: "14 Feet",
              link: "/",
            },
          ],
        },
        {
          name: "Shoofly/Tassels",
          link: "/",
          subItems: [
            {
              name: "Tassel Style 1",
              link: "/",
            },
            {
              name: "Tassel Style 2",
              link: "/",
            },
            {
              name: "Tassel Style 3",
              link: "/",
            },
            {
              name: "Tassel Style 4",
              link: "/",
            },
            {
              name: "Tassel Style 5",
              link: "/",
            },
            {
              name: "Tassel Style 6",
              link: "/",
            },
            {
              name: "Tassel Style 7",
              link: "/",
            },
            {
              name: "Tassel Style 8",
              link: "/",
            },
            {
              name: "Tassel Style 9",
              link: "/",
            },
            {
              name: "Tassel Style 10",
              link: "/",
            },
            {
              name: "w/ Silver Ferrule",
              link: "/",
            },
            {
              name: "Other Tassels",
              link: "/",
            },
          ],
        },
        {
          name: "Key Chains",
          link: "/",
          subItems: [
            {
              name: "KC Style 1 (KC-16)",
              link: "/",
            },
            {
              name: "KC Style 2",
              link: "/",
            },
            {
              name: "KC Style 3",
              link: "/",
            },
            {
              name: "KC Style 4",
              link: "/",
            },
            {
              name: "KC Style 5",
              link: "/",
            },
            {
              name: "KC Style 6",
              link: "/",
            },
            {
              name: "KC Style 7",
              link: "/",
            },
            {
              name: "KC Style 8",
              link: "/",
            },
            {
              name: "KC Style 9",
              link: "/",
            },
            {
              name: "KC Style 10",
              link: "/",
            },
            {
              name: "Other Key Chains",
              link: "/",
            },
          ],
        },
        {
          name: "Jewlery",
          link: "/",
          subItems: [
            {
              name: "Bracelets",
              link: "/",
            },
            {
              name: "Earrings",
              link: "/",
            },
            {
              name: "Sets",
              link: "/",
            },
          ],
        },
        {
          name: "Mecates (Mane Horse Hair)",
          link: "/",
          subItems: [
            {
              name: "4 Strands",
              link: "/",
            },
            {
              name: "6 Strands",
              link: "/",
            },
            {
              name: "8 Strands",
              link: "/",
            },
          ],
        },
      ],
    },
    {
      name: "Spurs",
      link: "/",
      items: [
        {
          name: "Spur Accessories",
          link: "/",
          subItems: [
            {
              name: "Rowels",
              link: "/",
            },
            {
              name: "Misc. Spur Accessories",
              link: "/",
            },
          ],
        },
        {
          name: "For Cutting Horses",
          link: "/",
        },
        {
          name: "Best Sellers",
          link: "/",
        },
        {
          name: "Western Pleasure",
          link: "/",
        },
        {
          name: "Spurs w/o Silver",
          link: "/",
        },
        {
          name: "Spurs (By type of shank)",
          link: "/",
          subItems: [
            {
              name: "Straight (Almost none / No drop)",
              link: "/",
            },
            {
              name: "Curved Down - Quarter inch drop",
              link: "/",
            },
            {
              name: "Curved Down - Half inch drop",
              link: "/",
            },
            {
              name: "Up-Turning",
              link: "/",
            },
            {
              name: "Other Up-Turning",
              link: "/",
            },
            {
              name: "Goose Neck",
              link: "/",
            },
          ],
        },
        {
          name: "Roping Spurs",
          link: "/",
        },
        {
          name: "DOUBLE MOUNTED",
          link: "/",
        },
        {
          name: "Custom - w/ brand etc.",
          link: "/",
        },
        {
          name: "Special",
          link: "/",
        },
      ],
    },
    {
      name: "Buckle Sets for Hat Bands",
      link: "/",
      items: [
        {
          name: "Style 166",
          link: "/",
          subItems: [
            {
              name: "Jewelers Bronze",
              link: "/",
            },
            {
              name: "Silver",
              link: "/",
            },
          ],
        },
        {
          name: "Style 122-15P (San Antonio)",
          link: "/",
          subItems: [
            {
              name: "Silver",
              link: "/",
            },
            {
              name: "Silver w/ Stone",
              link: "/",
            },
            {
              name: "Silver Plated",
              link: "/",
            },
          ],
        },
      ],
    },
    {
      name: "Buckle Sets & Conchos",
      link: "/",
      items: [
        {
          name: "2 Piece Buckle Bar Buckle Set",
          link: "/",
          subItems: [
            {
              name: "Bar Buckle Set",
              link: "/",
            },
            {
              name: "Bar Buckle Standalone",
              link: "/",
            },
          ],
        },
        {
          name: "3 Piece Buckle Sets OV",
          link: "/",
        },
        {
          name: "3 Piece Buckle Sets OV - Heart",
          link: "/",
        },
        {
          name: "3 Piece Buckle Sets GERMAN SILVER",
          link: "/",
          subItems: [
            {
              name: "Santa Barbara #401",
              link: "/",
            },
            {
              name: "Sonoita #400",
              link: "/",
            },
          ],
        },
        {
          name: "Concho Buckles w/ Berries",
          link: "/",
        },
        {
          name: "Heart",
          link: "/",
        },
        {
          name: "Hexagon OV",
          link: "/",
        },
        {
          name: "Loredo Center Buckle Set",
          link: "/",
        },
        {
          name: "Longhorn Brown w/ OV",
          link: "/",
        },
        {
          name: "Pico Bola",
          link: "/",
        },
        {
          name: "Pico Bola w/ Berries",
          link: "/",
        },
        {
          name: "Santa Clara Conchos & Sets",
          link: "/",
        },
        {
          name: "Buckle Tips & Keepers",
          link: "/",
          subItems: [
            {
              name: "5/8 Inch Strap",
              link: "/",
            },
            {
              name: "1/2 Inch Strap",
              link: "/",
            },
            {
              name: "3/4 Inch Strap",
              link: "/",
            },
            {
              name: "1 Inch Strap",
              link: "/",
            },
          ],
        },
        {
          name: "Conchos",
          link: "/",
          subItems: [
            {
              name: "Arrow Head",
              link: "/",
            },
            {
              name: "Austin Star /w Turquoise",
              link: "/",
            },
            {
              name: "Breast Collar Concho",
              link: "/",
            },
            {
              name: "Card Suit Motif",
              link: "/",
            },
            {
              name: "Custom Conchos",
              link: "/",
            },
            {
              name: "Halter Conchos",
              link: "/",
            },
            {
              name: "Heart",
              link: "/",
            },
            {
              name: "Letter Conchos for Belt",
              link: "/",
            },
            {
              name: "Old West",
              link: "/",
            },
            {
              name: "Oval",
              link: "/",
            },
            {
              name: "Pico Bola Edge",
              link: "/",
            },
            {
              name: "Pico Bola with Berries",
              link: "/",
            },
            {
              name: "Round",
              link: "/",
            },
            {
              name: "Round w/ Silver Rope Edge",
              link: "/",
            },
            {
              name: "Santa Clara (aka Daisy)",
              link: "/",
            },
            {
              name: "Star with Berries",
              link: "/",
            },
            {
              name: "Turquoise",
              link: "/",
            },
          ],
        },
      ],
    },
    {
      name: "Rawhide & Leather",
      link: "/",
      items: [
        {
          name: "Bosals",
          link: "/",
          subItems: [
            {
              name: "Double Rope",
              link: "/",
            },
            {
              name: "Tie Down Nose Band",
              link: "/",
            },
            {
              name: "Bosal Hanger",
              link: "/",
            },
            {
              name: "GDR & Hanger",
              link: "/",
            },
            {
              name: "Bosals",
              link: "/",
            },
            {
              name: "Bosalitas",
              link: "/",
            },
            {
              name: "Broken Nose Bosalitas",
              link: "/",
            },
            {
              name: "Indian Hackamore",
              link: "/",
            },
          ],
        },
        {
          name: "Bull Whip or Latigo",
          link: "/",
        },
        {
          name: "Headstalls",
          link: "/",
        },
        {
          name: "Hondo - Rawhide",
          link: "/",
        },
        {
          name: "Indian Hackamore",
          link: "/",
        },
        {
          name: "Quirt (Whip)",
          link: "/",
        },
        {
          name: "Rein Connectors",
          link: "/",
        },
        {
          name: "Riata",
          link: "/",
        },
        {
          name: "Belts",
          link: "/",
        },
        {
          name: "Reins",
          link: "/",
          subItems: [
            {
              name: "Charro Reins",
              link: "/",
            },
            {
              name: "Romal Reins",
              link: "/",
            },
            {
              name: "Roping Reins",
              link: "/",
            },
            {
              name: "Split Reins",
              link: "/",
            },
          ],
        },
        {
          name: "Shoofly/Tassel",
          link: "/",
        },
        {
          name: "Straps",
          link: "/",
          subItems: [
            {
              name: "Curb Straps",
              link: "/",
            },
            {
              name: "Chin Straps",
              link: "/",
            },
            {
              name: "Slobber Straps",
              link: "/",
            },
          ],
        },
      ],
    },
  ]);

  const {
    setSearchQueryInput,
    setCurrentlySelectedQuery,
    setSecondaryCategory,
    setupQuery,
    setMainCategory,
    secondaryQuery,
    setSecondaryQuery,
  } = useMainStore();

  return (
    <ul className="menu bg-base-200 rounded-b-2xl max-[700px]:hidden  min-w-80">
      <NavInput></NavInput>
      {/* <li>
                <details open={false}>
                    <summary>Parent</summary>
                    <ul>
                        <li><a>Submenu 1</a></li>
                        <li><a>Submenu 2</a></li>
                        <li>
                            <details open={false}>
                                <summary>Parent</summary>
                                <ul>
                                    <li><a>Submenu 1</a></li>
                                    <li><a>Submenu 2</a></li>
                                </ul>
                            </details>
                        </li>
                    </ul>
                </details>
            </li> */}

      {exampleData.map((menuItem, menuItemKey) =>
        menuItem.items.length === 0 ? (
          <li key={menuItemKey + 100}>
            <a>{menuItem.name}</a>
          </li>
        ) : (
          <li
            key={menuItemKey}
            onClick={() => {
              if (!menuItem.status) {
                console.log(menuItem.name);
                setMainCategory(menuItem.name);
                setExampleData((prev) => {
                  let copy = [...prev];
                  copy.forEach((i) => {
                    if (i !== menuItem) {
                      i.status = false;
                    } else {
                      i.status = true;
                    }
                  });
                  return (prev = [...copy]);
                });
              }
            }}
          >
            <details open={menuItem.status}>
              <summary>{menuItem.name}</summary>
              <ul>
                {menuItem.items.map((subMenuItem, subMenuItemKey) =>
                  !subMenuItem.subItems?.length ? (
                    <li
                      key={subMenuItemKey}
                      onClick={(e) => {
                        e.preventDefault();
                        setSearchQueryInput(null);
                        setCurrentlySelectedQuery(subMenuItem.name);
                        console.log("About to set...");
                        setSecondaryCategory(subMenuItem.name);
                        setSecondaryQuery(subMenuItem.link);
                        console.log(data.data);
                        setupQuery(data.data);
                      }}
                    >
                      <a href="">{subMenuItem.name}</a>
                    </li>
                  ) : (
                    <li
                      key={subMenuItemKey}
                      onClick={() => {
                        console.log("Setting....");
                        setSecondaryCategory(subMenuItem.name);
                      }}
                    >
                      <details>
                        <summary>{subMenuItem.name}</summary>
                        <ul>
                          {subMenuItem.subItems.map((item, key) => (
                            <li
                              key={key}
                              onClick={(e) => {
                                e.preventDefault();
                                setSearchQueryInput(null);
                                setCurrentlySelectedQuery(item.name);
                                setSecondaryQuery(item.link);
                                console.log(secondaryQuery);
                                console.log(data.data);
                                setupQuery(data.data);
                              }}
                            >
                              <a>{item.name}</a>
                            </li>
                          ))}
                        </ul>
                      </details>
                    </li>
                  ),
                )}
              </ul>
            </details>
          </li>
        ),
      )}
    </ul>
  );
};

export default SideMenu;
