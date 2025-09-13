const inputBox = document.querySelector(".search input");
    const listContainer = document.getElementById("list-container");

    function addTask()
    {
        if(inputBox.value === ''){
            alert("You must write something!");
        }

        else{
            let li = document.createElement("li"); /* we create html with the tag name 'li' */
            li.innerHTML = inputBox.value;
            listContainer.appendChild(li); /* this li should be display under the list-container*/
            let span = document.createElement("span");
            span.innerHTML = "\u00d7"; /* cross icon , unicode*/
            li.appendChild(span);
            
        }

        inputBox.value ="";
        saveData();
    }

    listContainer.addEventListener("click",function(e){
        /*function(e) kullanmanın tipik bir nedeni, aynı olaya birden fazla event listener eklemek 
        ve her bir listener'ın tıklama olayını işlemesi durumudur. */ 
        
        if(e.target.tagName === "LI") /*e.target: Bu, tıklanan HTML öğesini temsil eden bir referanstır*/
        {
            e.target.classList.toggle("checked");
            /*Bu kod bloğu, kullanıcının bir <li> (list item) elemanına tıkladığında, 
                ilgili elemanın sınıfını "checked" olarak değiştirir veya kaldırır. 
                Genel olarak, "toggle" kelimesi bir şeyin durumunu tersine çevirmek veya değiştirmek anlamına gelir. */
            saveData();
        }

        else if(e.target.tagName === "SPAN")
        {
            e.target.parentElement.remove(); /* parent element is LI */
            saveData();
        }

    },false);

    /*ifadesindeki false parametresi, tıklama olayının en içteki öğeden başlayarak en dıştaki öğeye doğru yayılmasını belirtir. YaddTask*/
    function saveData(){
        /*Whenever we add a task, it will save the sata 
        So, when we refresh the page we wont lose the datas */
        localStorage.setItem("data", listContainer.innerHTML);
        /* tüm bilgiler data isminde toplanacak */
        /*setItem metodunu kullanarak "data" adında bir anahtarla listContainer elemanının içeriğini kaydeder.*/
    }

    function showTask(){
        listContainer.innerHTML = localStorage.getItem("data");
    }

    showTask();
    /*showTask fonksiyonunun en sona yazılmasının nedeni,
        sayfa yüklendiğinde önceden kaydedilmiş veriyi görüntülemek ve sayfanın tamamen yüklenmiş olmasını beklemektir.
        Tarayıcı sayfa yüklendiğinde yukarıdan aşağıya doğru JavaScript kodunu sırayla çalıştırır. 
        yukarıdaki fonksiyonların içine girmeyecek direkt burası çalıaşcaktır. */
