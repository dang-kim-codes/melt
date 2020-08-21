// import data from './temp'
const fs = require('fs')
const file = './trends.txt';
// const reg = "/<span class=\"cls_005\b[^>]*\">(.*?)</span>/"
{/* <span class="cls_005">(.*)</span> */}
let res;
let text;
let trend = {};
let features = []

const getTrend = (file) => {
  fs.open(file,'r', (err,fd) => {
    if (err){
     console.log(err);
    }
    fs.readFile(file, (err,data) => {
      if (err) {
        console.log(err);
      }
      text = data.toString();
      //  var res = text.match(/<span class=\"cls_005\b[^>]*\">(.*?)<\/span>/g);
      res = text.match(/Story(.*?)</g);
      // res = text.match(/Story(.*?)[0-9]+ - [A-Za-z]+, +[A-Z]{2},+ [0-9]{1,2}\/[0-9]{1,2}\/[0-9]{4}/g);
      // console.log(res);

      // fs.writeFile("temp.txt", [res], (err) => {
      //   if (err) console.log('error writing');
      //   console.log('successfully written to file')
      // })
      console.log('res', res)
    })
  });
}

getTrend(file);

// let data = [ 'Story 621 - Bronx, NY, 2/7/2018',
// 'Story 322 - Queens, NY, 5/9/2017',
// 'Story 624 - Bronx, NY, 2/12/2018',
// 'Story 240 - Queens, NY, 2/26/2017',
// 'Story 483 - Bronx, NY, 8/9/2017',
// 'Story 308 - Queens, NY, 2/2/2017',
// 'Story 666 - Queens, NY, 4/6/2018',
// 'Story 713 - Queens, NY, 1/23/2018',
// 'Story 723 - Brooklyn, NY, 05/03/2018',
// 'Story 241 - Brooklyn, NY, 2/8/2017',
// 'Story 430 - Brooklyn, NY, 9/21/2017',
// 'Story 566 - Bronx, NY, 7/11/2017',
// 'Story 290 - Ossining, NY, 6/7/2017',
// 'Story 581 - Queens, NY, 12/27/2017',
// 'Story 292 - Brooklyn, NY, 5/16/2017',
// 'Story 547 - Brooklyn, NY, 12/1/2017',
// 'Story 501 - Brooklyn, NY, 11/20/2017',
// 'Story 699 - Bronx, NY, 4/12/2018',
// 'Story 682 - Brooklyn, NY, 4/10/2018',
// 'Story 687 - Brooklyn, NY, 4/11/2018',
// 'Story 480 - Bronx, NY, 10/10/2017',
// 'Story 728 - Brooklyn, NY, 5/8/2018' ]



// for (let i = 0; i < data.length; i++) {
//   let split = data[i].split(', NY,');
//   marker = {
//     location: `${split[0]}, NY`,
//     data: split[1],
//     coordinates: coordinates[i]
//   }
//   features.push(marker);
// }

// trend["features"] = JSON.stringify(features);
// console.log(trend)