// 1. جلب نموذج الاستمارة من صفحة HTML باستخدام المعرف (ID)
const movieForm = document.getElementById('movieForm');

//  التأكد أننا داخل صفحة الأدمين التي تحتوي على الفورم
if (movieForm) {
    //  الاستماع لحدث إرسال الاستمارة عند الضغط على زر الحفظ
    movieForm.addEventListener('submit', function(e) {
        // منع السلوك الافتراضي للمتصفح لمنع إعادة تحديث الصفحة وضياع البيانات
        e.preventDefault();

        //  جلب القيم النصية المدخلة داخل صناديق الـ HTML مباشرة
        const titleValue = document.getElementById('movieTitle').value;
        const imgValue = document.getElementById('movieImg').value;
        const categoryValue = document.getElementById('movieCategory').value;
        const plotValue = document.getElementById('moviePlot').value;

        //  تجميع البيانات في كائن (Object) بسيط يمثل الفيلم الجديد
        const newMovie = {
            id: Date.now(), // إنشاء رقم فريد للفيلم يعتمد على وقت الإضافة ة
            title: titleValue,
            img: imgValue,
            category: categoryValue,
            plot: plotValue
        };

        //  جلب مصفوفة الأفلام المخزنة مسبقاً في المتصفح، أو إنشاء مصفوفة فارغة [] إذا كان أول فيلم
        let customMovies = JSON.parse(localStorage.getItem('customMovies')) || [];

        //  إضافة كائن الفيلم الجديد إلى المصفوفة
        customMovies.push(newMovie);

        //  حفظ المصفوفة المحدثة في الـ LocalStorage بعد تحويلها إلى نص عبر (stringify)
        localStorage.setItem('customMovies', JSON.stringify(customMovies));

        // إظهار الرسالة التنبيهية ة
        alert('تم إضافة الفيلم بنجاح!');

        //  تنظيف الحقول وإعادة توجيه المستخدم تلقائياً للصفحة الرئيسية
        movieForm.reset();
        window.location.href = 'index.html';
    });
}