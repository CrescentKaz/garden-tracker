// this is the test file for the planted array 
const NA = "N/A";
const Pumpkin = "Pumpkin";
const Basil = "Basil";
const Parsley = "Parsley";
const Chocolate_Mint = "Chocolate Mint";
const Broccoli = "Broccoli";
const Carrot = "Carrot";
const Blackberry = "Blackberry";
const Garlic = "Garlic";


window.gardenData2 = [
    {
        plot: 1,
        // max of 9 spots
        spot: [Pumpkin, Basil, Basil, 
               Basil, Basil, Basil, 
               Basil, Basil, Basil],
        // all dates should be stored as YYYY-MM-DD
        sDate: [0, NA, NA,
                NA, NA, NA,
                NA, NA, NA],
        // max of 24 cells
        cell: [0, 1, 2, 3, 4, 5, 6, 
               7, Parsley, 9, 10, Chocolate_Mint, 
               Chocolate_Mint, 13, 14, 15, 16, 17, 18, 
               19, 20, Carrot, 22, 23],
        // all dates should be stored as YYYY-MM-DD
        cDate: [0, 1, 2, 3, 4, 5, 6, 
               7, 2024-12-28, 9, 10, 2024-09-21, 
               2024-09-21, 13, 14, 15, 16, 17, 18, 
               19, 20, 21, 22, 23],
        // for the notes, include when stuff was planted or anything that might be useful in the future.
        notes: "Basil is wild grown from previous pots seeding the plot. Carrot was planted 20260328. Pumpkin was planted 20260829. "
    },
    {
        plot: 2,
        // max of 9 spots
        spot: [Broccoli, 1, Broccoli,
               Broccoli, 4, Broccoli,
               Broccoli, 7, Broccoli],
        // all dates should be stored as YYYY-MM-DD
        sDate: [0, 1, 2,
                3, 4, 5,
                6, 7, 8],
        // max of 24 cells
        cell: [0, 1, 2, 3, 4, 5, 6, 
               7, 8, 9, 10, 11, 
               12, 13, 14, 15, 16, 17, 18, 
               19, 20, 21, 22, 23],
        // all dates should be stored as YYYY-MM-DD
        cDate: [0, 1, 2, 3, 4, 5, 6, 
               7, 8, 9, 10, 11, 
               12, 13, 14, 15, 16, 17, 18, 
               19, 20, 21, 22, 23],
        // for the notes, include when stuff was planted or anything that might be useful in the future.
        notes: ""
    },
    {
        plot: 3,
        // max of 9 spots
        spot: [0, Blackberry, 2, 
               3, 4, 5, 
               6, 7, 8],
        // all dates should be stored as YYYY-MM-DD
        sDate: [0, 1, 2,
                3, 4, 5,
                6, 7, 8],
        // max of 24 cells
        cell: [Garlic, Garlic, Garlic, Garlic, Garlic, Garlic, Garlic, 
               Garlic, 8, 9, 10, Garlic, 
               Garlic, Garlic, Garlic, Garlic, Garlic, Garlic, Garlic, 
               Garlic, Garlic, Garlic, Garlic, Garlic],
        // all dates should be stored as YYYY-MM-DD
        cDate: [0, 1, 2, 3, 4, 5, 6, 
               7, 8, 9, 10, 11, 
               12, 13, 14, 15, 16, 17, 18, 
               19, 20, 21, 22, 23],
        // for the notes, include when stuff was planted or anything that might be useful in the future.
        notes: "Garlic was planted on 12/5/2026."
    },
    {
        plot: 4,
        // max of unknown spots
        spot: [],
        // max of unknown cells
        cell: [],
        // for the notes, include when stuff was planted or anything that might be useful in the future.
        notes: ""
    },
    {
        plot: 5,
        // max of unknown spots
        spot: [],
        // max of unknown cells
        cell: [],
        // for the notes, include when stuff was planted or anything that might be useful in the future.
        notes: ""
    },
    {
        plot: "POTS",
        // max of unknown pots on the south side of the Eureka Lemon Tree
        south: [],
        // max of unknown pots on the north side of the Eureka Lemon Tree
        north: [],
        // for the notes, include when stuff was planted or anything that might be useful in the future.
        notes: ""
    }
];

/*
window.gardenData = [
    {
        plot: 2,
        location: "s4",
        item: "TESTING2",
        planted: 20000417,
        harvest: "",
        removed: "20260828"
    },
    {
        plot: 3,
        location: "c5",
        item: "TESTING3",
        planted: 20150515,
        harvest: "",
        removed: ""
    },
    {
        plot: 1,
        location: "c13",
        item: "Chocolate Mint",
        planted: 20240921,
        harvest: "as needed",
        removed: ""
    },
    {
        plot: 1,
        location: "c12",
        item: "Chocolate Mint",
        planted: 20240921,
        harvest: "as needed",
        removed: ""
    },
    {
        plot: 1,
        location: "s4",
        item: "Broccoli",
        planted: 20241001,
        harvest: "March 2026",
        removed: 20260317
    },
    {
        plot: 1,
        location: "c9",
        item: "Parsley",
        planted: 20241228,
        harvest: "as needed",
        removed: ""
    },
    {
        plot: 1,
        location: "c10",
        item: "Parsley",
        planted: 20241228,
        harvest: "as needed",
        removed: "20261001"
    },
    {
        plot: 1,
        location: "c11",
        item: "Parsley",
        planted: 20241228,
        harvest: "as needed",
        removed: 20260822
    },
    {
        plot: 1,
        location: "c6",
        item: "Strawberries",
        planted: 20250426, 
        harvest: "as needed",
        removed: 20260328
    },
    {
        plot: 1,
        location: "c7",
        item: "Strawberries",
        planted: 20250426,
        harvest: "as needed",
        removed: 20260328
    },
    {
        plot: 1,
        location: "c8",
        item: "Strawberries",
        planted: 20250426,
        harvest: "as needed",
        removed: 20260328
    },
    {
        plot: 1,
        location: "s1",
        item: "Peas",
        planted: 20260227,
        //planted date is inaccurate
        harvest: "2026",
        //removed date isn't accurate enough
        removed: 2026
    },
    {
        plot: 1,
        location: "s2",
        item: "Peas",
        planted: 20260227,
        //planted date is inaccurate
        harvest: "2026",
        //removed date isn't accurate enough
        removed: 2026
    },
    {
        plot: 1,
        location: "s3",
        item: "Peas",
        planted: 20260227,
        //planted date is inaccurate
        harvest: "2026",
        //removed date isn't accurate enough
        removed: 2026
    },
    {
        plot: 1,
        location: "s7",
        item: "Peas",
        planted: 20260227,
        //planted date is inaccurate
        harvest: "2026",
        //removed date isn't accurate enough
        removed: 2026
    },
    {
        plot: 1,
        location: "s8",
        item: "Peas",
        planted: 20260227,
        //planted date is inaccurate
        harvest: "2026",
        //removed date isn't accurate enough
        removed: 2026
    },
    {
        plot: 1,
        location: "s9",
        item: "Peas",
        planted: 20260227,
        //planted date is inaccurate
        harvest: "2026",
        //removed date isn't accurate enough
        removed: 2026
    },
    {
        plot: 1,
        location: "c1",
        item: "Basil",
        planted: 20260314,
        harvest: "",
        removed: 20260811
    },
    {
        plot: 1,
        location: "c3",
        item: "Basil",
        planted: 20260314,
        harvest: "",
        removed: 20260811
    },
    {
        plot: 1,
        location: "c5",
        item: "Basil",
        planted: 20260314,
        harvest: "",
        removed: 20260811
    },
    {
        plot: 1,
        location: "c2",
        item: "Carrots",
        planted: 20260328,
        harvest: "",
        removed: 20260811
    },
    {
        plot: 1,
        location: "c4",
        item: "Carrots",
        planted: 20260328,
        harvest: "",
        removed: 20260811
    },
    {
        plot: 1,
        location: "c14",
        item: "Oregano",
        planted: 20260328,
        harvest: "",
        removed: 20260811
    },
    {
        plot: 1,
        location: "c15",
        item: "Strawberries",
        planted: 20260328,
        harvest: "",
        removed: 20260811
    },
    {
        plot: 1,
        location: "c16",
        item: "Oregano",
        planted: 20260328,
        harvest: "",
        removed: 20260811
    },
    {
        plot: 1,
        location: "c17",
        item: "Strawberries",
        planted: 20260328,
        harvest: "",
        removed: 20260811
    },
    {
        plot: 1,
        location: "c18",
        item: "Oregano",
        planted: 20260328,
        harvest: "",
        removed: 20260811
    },

    {
        plot: 1,
        location: "c19",
        item: "Marigold",
        planted: 20260328,
        harvest: "",
        removed: 20260811
    },
    {
        plot: 1,
        location: "c20",
        item: "Carrots",
        planted: 20260328,
        harvest: "",
        removed: 20260811
    },
    {
        plot: 1,
        location: "c21",
        item: "Marigold",
        planted: 20260328,
        harvest: "",
        removed: 20260811
    },
    {
        plot: 1,
        location: "c22",
        item: "Carrots",
        planted: 20260328,
        harvest: "",
        removed: ""
    },
    {
        plot: 1,
        location: "c23",
        item: "Marigold",
        planted: 20260328,
        harvest: "",
        removed: 20260811
    },
    {
        plot: 1,
        location: "c24",
        item: "Carrots",
        planted: 20260328,
        harvest: "",
        removed: 20260811
    },
    {
        plot: 1,
        location: "s4",
        item: "Lettuce",
        planted: 20260328,
        harvest: "",
        removed: 20260811
    },
    {
        plot: 1,
        location: "s1",
        item: "Pumpkin",
        planted: 20260829,
        harvest: "20261127",
        removed: ""
    },
    {
        plot: 2,
        location: "s1",
        item: "Corn",
        planted: 20260829,
        harvest: "20261127",
        removed: ""
    },
    {
        plot: 2,
        location: "s2",
        item: "Corn",
        planted: 20260829,
        harvest: "20261127",
        removed: ""
    },
    {
        plot: 2,
        location: "s3",
        item: "Corn",
        planted: 20260829,
        harvest: "20261127",
        removed: ""
    },
    {
        plot: 2,
        location: "s4",
        item: "Corn",
        planted: 20260829,
        harvest: "20261127",
        removed: ""
    },
    {
        plot: 2,
        location: "s5",
        item: "Corn",
        planted: 20260829,
        harvest: "20261127",
        removed: ""
    },
    {
        plot: 2,
        location: "s6",
        item: "Corn",
        planted: 20260829,
        harvest: "20261127",
        removed: ""
    },
    {
        plot: 2,
        location: "s7",
        item: "Corn",
        planted: 20260829,
        harvest: "20261127",
        removed: ""
    },
    {
        plot: 2,
        location: "s8",
        item: "Corn",
        planted: 20260829,
        harvest: "20261127",
        removed: ""
    },
    {
        plot: 2,
        location: "s9",
        item: "Corn",
        planted: 20260829,
        harvest: "20261127",
        removed: ""
    },
    {
        plot: 3,
        location: "s1",
        item: "Broccoli",
        planted: 20260829,
        harvest: "20261117",
        removed: ""
    },
    {
        plot: 3,
        location: "s3",
        item: "Broccoli",
        planted: 20260829,
        harvest: "20261117",
        removed: ""
    },
    {
        plot: 3,
        location: "s4",
        item: "Broccoli",
        planted: 20260829,
        harvest: "20261117",
        removed: ""
    },
    {
        plot: 3,
        location: "s6",
        item: "Broccoli",
        planted: 20260829,
        harvest: "20261117",
        removed: ""
    },
    {
        plot: 3,
        location: "s7",
        item: "Broccoli",
        planted: 20260829,
        harvest: "20261117",
        removed: ""
    },
    {
        plot: 3,
        location: "s9",
        item: "Broccoli",
        planted: 20260829,
        harvest: "20261117",
        removed: ""
    },
    {
        plot: 1,
        location: "s2",
        item: "Basil",
        planted: 20260829,
        harvest: "",
        removed: ""
    },
    {
        plot: 1,
        location: "s3",
        item: "Basil",
        planted: 20260829,
        harvest: "",
        removed: ""
    },
    {
        plot: 1,
        location: "s4",
        item: "Basil",
        planted: 20260815,
        // planted date may or may not be accurate
        harvest: "",
        removed: ""
    },
    {
        plot: 1,
        location: "s5",
        item: "Basil",
        planted: 20260829,
        // planted date may or may not be accurate
        harvest: "",
        removed: ""
    },
    {
        plot: 1,
        location: "s7",
        item: "Basil",
        planted: 20260829,
        harvest: "",
        removed: ""
    },
    {
        plot: 1,
        location: "s8",
        item: "Basil",
        planted: 20260829,
        harvest: "",
        removed: ""
    },
    {
        plot: 1,
        location: "s9",
        item: "Basil",
        planted: 20260825,
        harvest: "",
        removed: ""
    },
    {
        plot: #,
        location: "",
        item: "",
        planted: YYYYMMDD,
        harvest: "",
        removed: "" / YYYYMMDD
    },
];
*/
