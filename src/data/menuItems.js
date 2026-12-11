const foodImages = {
  idli: "https://commons.wikimedia.org/wiki/Special:FilePath/Idli%20(South%20Indian%20cuisine).jpg",
  plainDosa: "https://commons.wikimedia.org/wiki/Special:FilePath/Plain%20dosa.jpg",
  puri: "https://commons.wikimedia.org/wiki/Special:FilePath/Fried%20Indian%20Bread%20-%20Puri.jpg",
  mysoreBonda: "https://commons.wikimedia.org/wiki/Special:FilePath/Mysuru%20Bonda.jpg",
  masalaDosa: "https://commons.wikimedia.org/wiki/Special:FilePath/Masala%20Dosa%202.jpg",
  vada: "https://commons.wikimedia.org/wiki/Special:FilePath/Aesthetic%20Medu%20Vadai.jpg",
  chapati: "https://commons.wikimedia.org/wiki/Special:FilePath/Chapati%20roti.jpg",
  upmaDosa: "https://commons.wikimedia.org/wiki/Special:FilePath/Rawa%20Masala%20Dosa.jpg",
  ravvaBonda: "https://commons.wikimedia.org/wiki/Special:FilePath/Mysuru%20Bonda.jpg",
};

export const menuItems = {
  morning: [
    { name: "Idli", image: foodImages.idli },
    { name: "Plain Dosa", image: foodImages.plainDosa },
    { name: "Puri", image: foodImages.puri },
    { name: "Mysore Bonda", image: foodImages.mysoreBonda },
    { name: "Ravva Bonda", image: foodImages.ravvaBonda },
    { name: "Masala Dosa", image: foodImages.masalaDosa },
    { name: "Upma Dosa", image: foodImages.upmaDosa },
    { name: "Vada", image: foodImages.vada },
  ],

  evening: [
    { name: "Chapati", image: foodImages.chapati, priority: true },
    { name: "Idli", image: foodImages.idli },
    { name: "Plain Dosa", image: foodImages.plainDosa },
    { name: "Puri", image: foodImages.puri },
    { name: "Mysore Bonda", image: foodImages.mysoreBonda },
    { name: "Ravva Bonda", image: foodImages.ravvaBonda },
    { name: "Masala Dosa", image: foodImages.masalaDosa },
    { name: "Upma Dosa", image: foodImages.upmaDosa },
    { name: "Vada", image: foodImages.vada },
  ],
};
