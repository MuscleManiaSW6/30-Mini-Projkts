const testimonial = [
    {
        name: "Mike Bell",

        photoURL: "https://images.unsplash.com/photo-1633332755192-727a05c4013d?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8dXNlcnxlbnwwfHwwfHx8MA%3D%3D",

        testimony: "I can't believe the incredible transformation in our workflow since partnering with metaMorphosis. Their SaaS solution has revolutionized the way we do business. Efficiency, innovation, and reliability are major reasons why we highly recommend metaMorphosis"
    },

    {
        name: "Alexandra Jones",

        photoURL: "https://images.unsplash.com/photo-1586297135537-94bc9ba060aa?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",

        testimony: "metaMorphosis offers an innovative SaaS solution that truly transforms businesses. Thanks to their cutting-edge technology, our efficiency has skyrocketed. Highly recommend metaMorphosis for anyone seeking seamless integration and streamlined processes."
    },

    {
        name: "Cole Reynolds",

        photoURL: "https://images.unsplash.com/photo-1640951613773-54706e06851d?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",

        testimony: "I am incredibly impressed with the level of service and innovation provided by metaMorphosis. Their SaaS solution has truly transformed our business operations, streamlining processes and increasing efficiency. I highly recommend metaMorphosis to any company looking to evolve and stay ahead of the curve."
    }
];

const imgEl = document.querySelector("img");
const textEl = document.querySelector(".testimony");
const usernameEl = document.querySelector(".username");

let idx = 0;

updateTestimonial();

function updateTestimonial() {
    const { name, photoURL, testimony } = testimonial[idx];
    imgEl.src = photoURL;
    textEl.innerText = testimony;
    usernameEl.innerText = name;
    idx++;
    if (idx === testimonial.length) {
        idx = 0;
    }
    setTimeout(() => {updateTestimonial()}, 5000);
}