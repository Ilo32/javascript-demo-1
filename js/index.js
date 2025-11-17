const scalingtitlesarray = ['Rad 1', 'Rad 2', 'Rad 3', 'Rad 4', 'Rad 5'];

const rowarrays = {
    1: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
    2: [9, 8, 7, 6, 5, 4, 3, 2, 1, 0],
    3: ['Ett', 'Två', 'Tre', 'Fyra', 'Fem', 'Sex', 'Sju', 'Åtta', 'Nio', 'Tio']
}

const vipnumbers = [4,8,'Sex']

const maincontainer = document.createElement('div');
maincontainer.style.textAlign = 'center';
document.body.appendChild(maincontainer);

for (const Title in scalingtitlesarray) {
    const titleelement = document.createElement('h1');
    titleelement.textContent = scalingtitlesarray[Title];
    titleelement.style.fontSize = `${1 + Number(Title/2)}rem`; // Vi ÄLSKAR matte.
    titleelement.style.backgroundColor = `hsl(${Title * 60}, 70%, 80%)`;
    maincontainer.appendChild(titleelement);
}

const rowboxcontainer = document.createElement('div');
rowboxcontainer.classList.add('rowbox');
maincontainer.appendChild(rowboxcontainer);

for (let i = 1; i <= 3; i++) {
    const currentrowarray = rowarrays[i];
    const currentrowdiv = document.createElement('div');
    currentrowdiv.classList.add('colbox');
    currentrowdiv.style.display = 'flex';
    currentrowdiv.style.flexDirection = 'column';
    rowboxcontainer.appendChild(currentrowdiv);

    currentrowarray.forEach((item, idx) => {
        const itemelement = document.createElement('div');
        const paragraph = document.createElement('p');

        const isnumber = typeof item === 'number';
        const even = isnumber ? item % 2 === 0 : idx % 2 === 0;
        itemelement.style.backgroundColor = even ? 'white' : 'lightblue';

        itemelement.style.width = '4rem';
        itemelement.style.display = 'flex';
        itemelement.style.alignItems = 'center';

        const justifyMap = {1: 'flex-start', 2: 'center', 3: 'flex-end'};
        itemelement.style.justifyContent = justifyMap[i] || 'center';

        paragraph.textContent = item;
        paragraph.style.margin = '0';
        itemelement.appendChild(paragraph);

        const vipforcolumn = vipnumbers[i - 1];
        if (item === vipforcolumn) {
            itemelement.style.backgroundColor = 'gold';
            paragraph.style.fontWeight = 'bold';
        }

        currentrowdiv.appendChild(itemelement);
    });
}
