var config = {
    // The basemap style. OpenFreeMap's styles need no account and no key.
    style: "https://tiles.openfreemap.org/styles/positron",

    // A marker at the centre of each chapter's view
    showMarkers: true,
    markerColor: "#3FB1CE",

    // A small overview map in one corner
    inset: true,
    insetStyle: "https://tiles.openfreemap.org/styles/positron",
    insetPosition: "bottom-right", // "top-left", "top-right", "bottom-left" or "bottom-right"
    insetZoom: 3,
    insetOptions: {
        markerColor: "orange"
    },

    // The colour of the story panels: "light" or "dark"
    theme: "light",

    // 3D terrain (off here)
    use3dTerrain: false,

    // Move through the chapters by itself (off here)
    auto: false,

    title: "Questioning Vancouver’s 15-Minute City Narrative",
    subtitle: "Finding Inequalities in Accessibility",
    byline: "By Tylor Choy, Eric Zhang, and Fengyu Zou",
    footer: "Data: <a href='https://github.com/fyzou333-source/final_project/blob/main/datasources-and-bib.md' target='_blank'>{Project Github}</a>. Basemap: <a href='https://openfreemap.org/' target='_blank'>OpenFreeMap</a>, <a href='https://openmaptiles.org/' target='_blank'>OpenMapTiles</a>, © <a href='https://www.openstreetmap.org/copyright' target='_blank'>OpenStreetMap contributors</a>. Created using the <a href='https://github.com/opengeos/maplibre-gl-storymaps' target='_blank'>MapLibre Storytelling</a> template, inspired by <a href='https://github.com/mapbox/storytelling' target='_blank'>Mapbox Storytelling</a>.",

    // The layers your story can show. Each layer starts invisible.
    // A chapter shows a layer when the layer's id is in the chapter's show list.
    layers: [
        {
            id: "everydayneeds",
            type: "circle",
            data: "./filtered_business.geojson",

            paint: {
                "circle-radius": 5,
                "circle-color": [
                    "match",
                    ["get", "businesstype"],
                    "Grocery Store", "#009E73",
                    "Retail Dealer - Food", "#E69F00",
                    "Food Market", "#F0E442",
                    "Pharmacy", "#0072B2",
                    "Health Care Facility", "#CC79A7",
                    "#707070"
                ],
                "circle-stroke-color": "#FFFFFF",
                "circle-stroke-width": 0.8
            },

            popup: ["businessname", "businesstype"]
        },

        {
            id: "schools",
            type: "circle",
            data: "./filtered_school.geojson",

            paint: {
                "circle-radius": 5,
                "circle-color": [
                    "match",
                    ["get", "school_category"],
                    "Public School", "#332288",
                    "Independent School", "#882255",
                    "#707070"
                ],
                "circle-stroke-color": "#FFFFFF",
                "circle-stroke-width": 0.8
            },

            popup: ["school_name", "school_category"]
        }
    ],

    // The chapters, in the order a reader scrolls through them
    chapters: [
        {
            alignment: "center",
            title: "Introduction",
            description: "The 15-minute city is an urban planning concept built on the idea of having everyday needs within a 15-minute walk, bike or transit trip (Moreno, 2021). Originally coined by Carlos Moreno with the example of Paris, other cities have adopted this concept in order to make a more urban friendly city. Vancouver’s urban landscape is defined by its own urban planning term, Vancouverism, characterized by mixed use developments, greenery, commercial and residential combined spaces. In addition to Vancouverism, Vancouver has also been seen as an example of a 15-minute city, with various studies showing the high level of walking accessibility that the city provides. Vancouver has been indirectly inspired by the 15-minute city concept as seen with their Climate Emergency Action Plan and their 2030 targets of having “90% of Vancouver residents living within an easy walk/roll of their daily needs” (City of Vancouver, 2026). While not specifically naming the concept and a walking time to a daily need, Vancouver continues to move towards more walkable cities for overall accessibility as well as carbon reduction. A study conducted by Hosford et al. shows that 79% of the population of Vancouver has access to a grocery store within a 15-minute walk or cycle (Hosford et al., 2022). However, various limitations exist in studies such as only focusing on grocery stores which are far from the everyday need that the 15-minute city concept encompasses. In order to contend Vancouver’s narrative as a 15-minute city, more research and visualizations are required to understand accessibility beyond grocery stores, inequalities to access, and areas that can be improved.  </br></br> In this essay, we aim to answer three guiding research questions that build on each other: Is Vancouver truly a 15-minute city? How can spatial accessibility inequities in urban spaces affect rent or housing prices? And what are the implications of the 15-minute city concept? In answering these questions, we provide various maps to help illustrate our findings and make them interactive for the readers' own needs. We aim to use this research to help Vancouver residents or any other people interested in urban accessibility to answer their own questions about the 15-minute city. ",
            location: { center: [-123.1139, 49.2610], zoom: 11.9, pitch: 0, bearing: 0 }
            // No show line: this chapter shows no layers
        },
        {
            alignment: "full",
            title: "Is Vancouver really a 15-minute city?",
            description: "The 15-minute city concept is based on the idea of easy access to an everyday need, but everyday needs are not equal, some people may need access to a certain service or location on a daily basis, while others may not. Moreno states that spaces that allow “(a) living, (b) working, (c) commerce, (d) healthcare, (e) education and (f) entertainment”, are to be considered an everyday need in his 15-minute city concept (Moreno, 2021). However, it is also noted that “basic amenities that younger people like children may be interested in may be different from those elderly people”, highlighting a gap in making an all encompassing category of everyday needs. Understanding that everyday needs vary from person to person, our map focuses on providing the basic necessities outlined by Moreno, but as well as other sources to let as many everyday needs be considered in Vancouver’s overall accessibility. </br> As previously mentioned, Vancouver focuses on walkability as a planning concept due to it being more carbon, community, and health friendly than having to rely on private transportation (City of Vancouver, n.d.). Our visualization focuses on walking as the main mode of transportation with the ability to change walking speeds. With the previous discussion on everyday needs, the map first shows where locations of everyday needs are, and then with a click on the need or at a home address, shows the distance that a 15-minute walk would cover. We are also using the Tobler’s hiking function to calculate the terrain, you will go fast downhill and slow uphill, by doing this we make sure the distance calculation is accurate. </br> AI Clarification: The code used to create the networking map specifically below includes assistance from a Large Language Model (Chat GPT-6). ",
            location: { center: [-123.1139, 49.2610], zoom: 11.9, pitch: 0, bearing: 0 },
            embed: "./Networking.html",
            embedHeight: 700,
            exploreAllowed: false,
            descriptionafter: "Click on the map to select a location and adjust the slider to change the walking speed.",
            show: ["everydayneeds", "schools"],
            showInset: false,
            showMarker: false
        },

        {
            alignment: "left",
            title: "Findings",
            description: "Understandably, the accessibility of everyday needs are not equally distributed among Vancouver. While grocery stores may be in reach for 79% of the population within a 15-minute walk as described by Hosford et al., other needs like health care facilities are not commonly accessible for much of the population as visible on the map (Hosford et al., 2022). Notably, the Victoria Fraserview area has a lack of grocery stores with a large amount of the surrounding area not within 15-minute walk of that need. This shows that one, everyday needs are not equally spread in a 15-minute radius for every part of the city, and two, that inequities exist in the different types of everyday needs with some needs much more prevalent than others across the entire city and certain areas.",
            location: { center: [-123.1139, 49.2610], zoom: 11.9, pitch: 0, bearing: 0 },
            showMarker: false,
            show: ["everydayneeds", "schools"],
        },

        {
            alignment: "full",
            title: "Can spatial accessibility inequities in urban spaces be related to income?",
            description: "In answering the second research question, we combine income with accessibility to find inequities in access to everyday needs in relation to household income. Allen and Farber (2019) find that “low socioeconomic status residents are generally more centrally located and have relatively higher levels of transit accessibility”, which we wanted to investigate with our interactive map. That means that in reality, lower income areas should have greater walkable access to everyday needs, considering the fact that lower income individuals may not have access to private transportation. Our second map challenges this argument by letting the viewer examine Vancouver neighbourhoods for themselves and determine whether or not they have more or less access depending on the area's median income.",
            location: { center: [-123.1139, 49.2610], zoom: 11.9, pitch: 0, bearing: 0 },
            exploreAllowed: false,
            showMarker: false,
            embed: "./neighbourhoods.html",
            embedHeight: 700,
            descriptionAfter: "This map reinforces the findings of the previous map that accessibility is geographically and socially uneven, and although patterns that Allen and Farber discuss exist among some neighbourhoods, they are not entirely true for every neighbourhood in Vancouver. Notably, the Downtown Eastside has a fairly low median income but also has a large amount of pharmacies, but zero recorded grocery stores. From Allen and Farber’s discussion, we would expect areas like this to have the greatest accessibility to everyday needs, but that does not seem to be the case. Alternatively, areas with higher median income like Shaughnessy do follow suit with their argument, with very little everyday needs within the neighbourhood space and within a 15-minute walk, suggesting that people in such areas, although less walkable, have other forms of accessibility through private vehicles that people in lower median income areas may not."
        },
        {
            alignment: "center",
            title: "What are the limitations of the 15-minute city? What does it hide?",
            description: "In answering the previous research questions with the visualizations, several spatial and socioeconomic inequalities have been discovered. The first visualization shows how not all everyday needs are equally accessible for all people across Vancouver. While grocery stores and restaurants are in abundance, other needs such as healthcare, childcare facilities, or even schools are less prevalent and can be outside of a 15-minute walk. The second visualization shows the relationship between household income and the number of everyday needs within each neighbourhood is also uneven. Some areas with lower income have plenty of everyday needs to accommodate residents like in Marpole, but other areas like Arbutus Ridge have an overall lower count of such needs. </br></br> The narrative of the 15-minute city hides various things that our maps can help highlight. First is that not all mobilities are accounted for and are accessible for all people. While the maps have sliders to adjust walking speeds, some roads may be unsafe during certain weather conditions, do not have adequate walking paths, or are not accommodating for those with mobility restrictions. This drastically changes what is accessible and within a 15-minute walk which is a limitation that the 15-minute city hides. In fact, Willberg et al. notes that the 15-minute concept can <q>exacerbate social inequalities [of] disadvantaged groups</q> (Willberg et al., 2023). In addition, accessibility is tied to affordability as seen in relation to housing in the second map, but also the affordability of the everyday needs themselves. Grocery stores are not all equal, some may be more expensive than others and others may not have culturally or dietarily  accommodating options. Therefore, while a certain area may have walking access to a large amount of everyday needs, whether or not those needs are economically accessible is overlooked in the 15-minute city concept. Maps are not neutral representations of the geographic and socioeconomic connections that make them; certain connections are shown while others are hidden and in a way, this is the case for visualizations surrounding the 15-minute city in Vancouver. Plainly, accessibility is experienced differently in person than it is on a map, which hides such concerns of affordability and walking conditions that may differ from person to person. ",
            location: { center: [-123.1139, 49.2610], zoom: 11.9, pitch: 0, bearing: 0 },
            showMarker: false,
            showInset: false,
        },
        {
            alignment: "center",
            title: "Conclusion: Why does the 15-minute city matter?",
            description: "Through answering and visualizing our proposed research questions, several critiques of the 15-minute city can be developed. One is that Vancouver is not close to being a 15-minute city when considering the unique everyday needs that differ from person to person. While there are certain needs that are sure to be a necessity; food from grocery stores, pharmacies or clinics for health needs, social areas like libraries and community centers, some may need access to a need more than others, making the everyday needs inherently uneven. Visualized with filters for each everyday need, it is clear that certain areas have better access to certain needs, and it only gets less accessible for more uncommon needs that still may be essential for some. Another is that accessibility is connected to income, where there are large inequalities of income to accessibility in certain places in Vancouver. </br> </br> We do understand that there are several limitations of our data and visualizations that may not give a full representation of walking accessibility in Vancouver. First is that the City’s business licenses that were used to denote everyday needs may not give a completely accurate description of the store. Several “Retail Dealer - Food” may actually be closer to grocery stores which could change real counts of every day needs. In addition, the second map uses an overall neighbourhood scale for household income which could be too large of an area. We understand an issue with borders as well, bordering off neighbourhoods can make it seem like everyday needs that fall outside may not be accessible, when in reality, those needs may be travelled to more often by residents closer to neighbouring borders.</br> </br> Still, the 15-minute city is a concept that works to better people’s health, create stronger communities, and cut down on carbon emissions with more walkable areas and public transportation infrastructure. Although parts of Vancouver may not be as walkable as common narratives of the city may make it seem, Vancouver continues progress to make 90% of people live within an easy walk of everyday needs (City of Vancouver, 2026). However, from our research and visualizations, we suggest that the concept should be more inclusive of all types of everyday needs and is prioritized for areas that would benefit from having more walkable access when considering income.",
            location: { center: [-123.1139, 49.2610], zoom: 11.9, pitch: 0, bearing: 0 },
            showMarker: false,
            show: ["everydayneeds", "schools"],
        }
    ]
};
