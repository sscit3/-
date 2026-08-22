const participations = [
    "تنظيم فعالية اليوم التقني",
    "تصميم منشورات النادي",
    "المشاركة في معرض الابتكار",
    "إدارة حسابات التواصل الاجتماعي"
];


// زر عرض المشاركات
const button = document.querySelector(".participations-btn");


button.addEventListener("click", function () {

    let message = "المشاركات:\n\n";

    participations.forEach((item, index) => {
        message += ${index + 1}- ${item}\n;
    });


    alert(message);

});