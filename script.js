var cells = document.getElementsByClassName("points");
var year;
var score;
var data;

//localStorage.clear();
load();

function load()
{
    data = JSON.parse(localStorage.getItem("data_" + year));

    if (data == null)
    {
        data = {};
    }

    var pointCheckValues = data[0];
    var bonusCheckValues = data[1];
    score = 0;

    if (pointCheckValues == null)
    {
        pointCheckValues = {};
    }

    if (bonusCheckValues == null)
    {
        bonusCheckValues = {};
    }

    for (var i = 0; i < cells.length; i++)
    {
        var pointCheck = cells[i].children[0];
        var bonusCheck = cells[i].getElementsByClassName("bonus")[0]?.children[0];

        if (pointCheckValues[i])
        {
            score += parseInt(pointCheck.dataset.points);
            pointCheck.checked = true;

            if (bonusCheck != null && bonusCheckValues[i])
            {
                score += parseInt(bonusCheck.dataset.bonus);
                bonusCheck.checked = true;
            }
        }
        else if (bonusCheck != null)
        {
            bonusCheck.disabled = true;
        }
    }

    refreshScore();
}

function save()
{
    playSound();

    var pointCheckValues = {};
    var bonusCheckValues = {};
    score = 0;

    for (var i = 0; i < cells.length; i++)
    {
        var pointCheck = cells[i].children[0];
        var bonusCheck = cells[i].getElementsByClassName("bonus")[0]?.children[0];

        if (pointCheck.checked)
        {
            score += parseInt(pointCheck.dataset.points);
            pointCheckValues[i] = pointCheck.checked;

            if (bonusCheck != null)
            {
                bonusCheckValues[i] = bonusCheck.checked;
                bonusCheck.disabled = false;

                if (bonusCheck.checked)
                {
                    score += parseInt(bonusCheck.dataset.bonus);
                }
            }
        }
        else if (bonusCheck != null)
        {
            bonusCheck.checked = false;
            bonusCheck.disabled = true;
        }
    }

    data[0] = pointCheckValues;
    data[1] = bonusCheckValues;

    localStorage.setItem("data_" + year, JSON.stringify(data));

    refreshScore();
}

function refreshScore()
{
    document.getElementById("score").innerHTML = score;
}

function playSound()
{
    var rand = getRandomInt(4);
    var audio;
    switch(rand) {
        case 0:
            audio = new Audio("sound_0.mp3");
            break;
        case 1:
            audio = new Audio("sound_1.mp3");
            break;
        case 2:
            audio = new Audio("sound_2.mp3");
            break;
        default:
            audio = new Audio("sound_3.mp3");
            break;
    }
    audio.play();
}

function getRandomInt(max)
{
    return Math.floor(Math.random() * max);
}