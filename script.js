const score_form = document.querySelector("body > form")
const studentScore = []

score_form.addEventListener('submit', (e) => {
    e.preventDefault()
    const english = document.querySelector("#english")
    const math = document.querySelector("#Maths")
    const history = document.querySelector("#history")
    const geography = document.querySelector("#geography")
    const Hindi = document.querySelector("#Hindi")

    // Convert values to numbers
    studentScore.length = 0 // clear previous data array
    studentScore.push(+english.value)
    studentScore.push(+math.value)
    studentScore.push(+Hindi.value)
    studentScore.push(+history.value)
    studentScore.push(+geography.value)

    console.log(studentScore)

    let max_mark = Math.max(...studentScore)
    let min_marks = Math.min(...studentScore)
    console.log(max_mark, min_marks)

    // Remove old svg before rendering new one
    d3.select("svg").remove()

    // Scaling
    let width_scale = d3.scaleLinear()
        .domain([0, max_mark])   // input: student scores
        .range([0, 300])         // output: bar width

    let color_scale = d3.scaleLinear()
        .domain([min_marks, max_mark]) 
        .range(["red", "blue"])

    const svg_conatiner = d3.select('body')
        .append('svg')
        .attr('width', 300)
        .attr('height', 400)
        .style('border', '5px solid pink')

    const bar = svg_conatiner.selectAll('rect')
        .data(studentScore)
        .enter()
        .append('rect')
        .attr('width', d => width_scale(d))  // use scaling
        .attr('height', 50)
        .attr('y', (d, i) => i * 60)
        .attr('fill', d => color_scale(d))   // color scaling
})

