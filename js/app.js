async function loadBook(){
    const response = await fetch("Books/FrontEndTechnologies/Books.json");
    const book = await response.json();

    console.log(book);

    const subject = book.subjects[0];
    const topic = subject.topics;

    console.log(topic);

    const sidebar = document.getElementById("sidebar");
    const heading = document.createElement("h2");
    heading.textContent = subject.title;
    sidebar.appendChild(heading);

    const list = document.createElement("ul");
    for (const t of topic) {
        const item = document.createElement("li");
        item.textContent = t.title;
        
        item.addEventListener("click", () => {
        document
           .querySelectorAll("#sidebar li")
           .forEach(li => li.classList.remove("active"));
           
        item.classList.add("active");
        loadTopic(t.file);
    });

    list.appendChild(item);
    }

    sidebar.appendChild(list);

    

}

async function loadTopic(file) {
    const response = await fetch("Books/FrontEndTechnologies/" + file);
    const markdown = await response.text();
    const html = marked.parse(markdown);

    document.getElementById("content").innerHTML = html;
    const content = document.getElementById("content");
    content.innerHTML = html;
    content.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", event => {

        event.preventDefault();

        const file = link.getAttribute("href");

        loadTopic("intro/" + file);
    });
});
}

loadBook();