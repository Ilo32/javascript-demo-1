const ScalingTitlesArray = ['Rad 1', 'Rad 2', 'Rad 3', 'Rad 4', 'Rad 5'];

const RowArrays = {
    1: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
    2: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
    3: ['Ett', 'Två', 'Tre', 'Fyra', 'Fem', 'Sex', 'Sju', 'Åtta', 'Nio', 'Tio']
}

const VIPNumbers = [4,8,'Sex']

const MainContainer = document.createElement('div');
MainContainer.style.textAlign = 'center';
document.body.appendChild(MainContainer);

for (const Title in ScalingTitlesArray) {
    const TitleElement = document.createElement('h1');
    TitleElement.textContent = ScalingTitlesArray[Title];
    TitleElement.style.fontSize = `${1 + Number(Title/2)}rem`; // Vi ÄLSKAR matte.
    TitleElement.style.backgroundColor = `hsl(${Title * 60}, 70%, 80%)`;
    MainContainer.appendChild(TitleElement);
}

const RowBoxContainer = document.createElement('div');
RowBoxContainer.classList.add('rowbox');
MainContainer.appendChild(RowBoxContainer);

for (let i = 1; i <= 3; i++) {
    const CurrentRowArray = RowArrays[i];
    const CurrentRowDiv = document.createElement('div');
    CurrentRowDiv.classList.add('colbox');
    CurrentRowDiv.style.display = 'flex';
    CurrentRowDiv.style.flexDirection = 'column';
    RowBoxContainer.appendChild(CurrentRowDiv);

    CurrentRowArray.forEach((item, idx) => {
        const ItemElement = document.createElement('div');
        const Paragraph = document.createElement('p');

        const isNumber = typeof item === 'number';
        const even = isNumber ? item % 2 === 0 : idx % 2 === 0;
        ItemElement.style.backgroundColor = even ? 'white' : 'lightblue';

        ItemElement.style.width = '4rem';
        ItemElement.style.display = 'flex';
        ItemElement.style.alignItems = 'center';

        const justifyMap = {1: 'flex-start', 2: 'center', 3: 'flex-end'};
        ItemElement.style.justifyContent = justifyMap[i] || 'center';

        Paragraph.textContent = item;
        Paragraph.style.margin = '0';
        ItemElement.appendChild(Paragraph);

        const vipForColumn = VIPNumbers[i - 1];
        if (item === vipForColumn) {
            ItemElement.style.backgroundColor = 'gold';
            Paragraph.style.fontWeight = 'bold';
        }

        CurrentRowDiv.appendChild(ItemElement);
    });
}