/* =====================================
   GAMESENSE AI
   LOCAL DATABASE
===================================== */


const footballDatabase = {


    Brazil:{


        league:"Brasileirão Série A",


        matches:[

            {
                home:"Flamengo",
                away:"Palmeiras",

                homeStats:{
                    attack:88,
                    defense:84,
                    form:90,
                    goalsAvg:2.1
                },


                awayStats:{
                    attack:86,
                    defense:87,
                    form:85,
                    goalsAvg:1.8
                }

            },


            {
                home:"Grêmio",
                away:"Internacional",

                homeStats:{
                    attack:78,
                    defense:80,
                    form:76,
                    goalsAvg:1.5
                },


                awayStats:{
                    attack:81,
                    defense:82,
                    form:79,
                    goalsAvg:1.6
                }

            }

        ]


    },




    France:{


        league:"Ligue 1",


        matches:[


            {

                home:"PSG",
                away:"Olympique Marseille",


                homeStats:{

                    attack:94,
                    defense:86,
                    form:92,
                    goalsAvg:2.8

                },


                awayStats:{

                    attack:80,
                    defense:78,
                    form:75,
                    goalsAvg:1.5

                }


            },



            {

                home:"Monaco",
                away:"Lyon",


                homeStats:{

                    attack:84,
                    defense:79,
                    form:82,
                    goalsAvg:1.9

                },


                awayStats:{

                    attack:81,
                    defense:77,
                    form:78,
                    goalsAvg:1.7

                }


            }


        ]

    }



};





/* =====================================
   GET COUNTRY DATA
===================================== */


function getCountryData(country){


    return footballDatabase[country] || null;


}