import anime from "animejs";


export function showRecIcon () {

    anime({
        targets: '#recIcon',
        opacity: [0, 0.75],
        scale: [0.0, 1],
        duration: 250,
        easing: 'linear', 
    })

}

export function hideRecIcon () {

    anime({
        targets: '#recIcon',
        opacity: [0.75, 0],
        scale: [1, 0],
        duration: 250,
        easing: 'linear', 
    })

}