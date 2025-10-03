const readline = require('readline');
const fs = require('fs');
const http = require('http');

///////////////////////////////////////////////
// how to get output on the terminal and how to input something on the terminal
// const readline = require('readline');
// const rl = readline.createInterface({
//     input:process.stdin,
//     output:process.stdout
// });


// rl.question("please enter your name :"  , (name)=>{
//     console.log(`you entered the name as ${name}`);
//     rl.close();
    
// })

// rl.on('close'  , ()=>{
//     console.log("interface is closed");
//     process.exit(0);
// })



////////////////////////////////////////////////
// nodejs for reading and writing file synchronously

// const fs = require('fs');
// let textIn = fs.readFileSync('./file/input.txt' , 'utf-8');
// console.log(textIn);

// let content = 'data for entering in the output file';
// fs.writeFileSync('./file/output.txt' , content);
 

//////////////////////////////////////////////////
// nodejs for reading and writing file asynchronously
// const fs = require('fs');
// fs.readFile('./file/start.txt' , 'utf-8' , (error1 , data1) => {
//     console.log(data1)
//     fs.readFile(`./file/${data1}.txt`, 'utf-8' , (error2 , data2)=> {
//         console.log(data2);
//         console.log(error2);  // null occurs when there is no error
//         fs.readFile('./file/append.txt' , 'utf-8' , (error3 , data3)=>{
//             console.log(data3);
//             fs.writeFile('./file/output.txt' , `${data2}\n\n${data3}\n\nDate created ${new Date()} ` , ()=>{
//                  console.log('file written successfully');
//             })
//         })
        
//     })
// })
// console.log('reading file....');



///////////////////////////////////////////////////////////////
// creating the first web server


// const http = require('http');
// const server = http.createServer((request , response)=>{
//     response.end(html);
//     console.log(('a new request recieved'));
    
// })

// server.listen(8000 , '127.0.0.1' ,  ()=>{
//     console.log("server has started");
    
// })


///////////////////////////////////////////////////////
// how req and res works 
// const html = fs.readFileSync('./template/index.html' , 'utf-8') // this is used to connect a html page that was created in template folder
// const server = http.createServer((request , response)=>{
//     response.end(html);                                       // this will send the html page as the res when the server is called
//     console.log(('a new request recieved'));
    
// })

// server.listen(8000 , '127.0.0.1' ,  ()=>{
//     console.log("server has started");
    
// })

///////////////////////////////////////////////////////////////////////////

// Routing - the way in which the client request are handled by the application endpoints
// const html = fs.readFileSync('./template/index.html' , 'utf-8') // this is used to connect a html page that was created in template folder
// const server = http.createServer((request , response)=>{
//    let path = request.url;
//    if(path === '/' || path.toLocaleLowerCase() === '/home'){
//     response.end('you are in home page')
//    }else if(path.toLocaleLowerCase() === '/about'){
//     response.end('you are i the about page');
//    }else if(path.toLocaleLowerCase() === '/contact'){
//     response.end('you are in the contact page');
//    }else {
//     response.end('error 404');
//    }
// })

// server.listen(8000 , '127.0.0.1' ,  ()=>{
//     console.log("server has started");
    
// })

//////////////////////////////////////////////////
// sending HTML response using router
// const html = fs.readFileSync('./template/index.html' , 'utf-8') // this is used to connect a html page that was created in template folder
// const server = http.createServer((request , response)=>{
//    let path = request.url;
//    if(path === '/' || path.toLocaleLowerCase() === '/home'){
//     response.end(html.replace('{{%content%}}' , 'you are in home page'))
//    }else if(path.toLocaleLowerCase() === '/about'){
//     response.end(html.replace('{{%content%}}' , 'you are in about page'));
//    }else if(path.toLocaleLowerCase() === '/contact'){
//     response.end(html.replace('{{%content%}}' , 'you are in contact page'));
//    }else {
//     response.end(html.replace('{{%content%}}' , 'page not found'));
//    }
// })

// server.listen(8000 , '127.0.0.1' ,  ()=>{
//     console.log("server has started");
    
// })

/////////////////////////////////////////////////////////
// setting header for response 
// const html = fs.readFileSync('./template/index.html' , 'utf-8') // this is used to connect a html page that was created in template folder
// const server = http.createServer((request , response)=>{
//    let path = request.url;
//    if(path === '/' || path.toLocaleLowerCase() === '/home'){
//     response.writeHead(200 , {
//         'content-Type' : 'text/html',
//         'my-Header' : 'hello world'
//     });
//     response.end(html.replace('{{%content%}}' , 'you are in home page'))
//    }else if(path.toLocaleLowerCase() === '/about'){
//     response.writeHead(200);
//     response.end(html.replace('{{%content%}}' , 'you are in about page'));
//    }else if(path.toLocaleLowerCase() === '/contact'){
//     response.writeHead(200);
//     response.end(html.replace('{{%content%}}' , 'you are in contact page'));
//    }
   
//    else {
//     response.writeHead(404);
//     response.end(html.replace('{{%content%}}' , 'page not found'));
//    }
// })

// server.listen(8000 , '127.0.0.1' ,  ()=>{
//     console.log("server has started");
    
// })


//////////////////////////////////////////////////////////////////
//working with JSON data
// const html = fs.readFileSync('./template/index.html' , 'utf-8') // this is used to connect a html page that was created in template folder
// let products = JSON.parse(fs.readFileSync('./data/products.json' , 'utf-8'));
// const server = http.createServer((request , response)=>{
//    let path = request.url;
//    if(path === '/' || path.toLocaleLowerCase() === '/home'){
//     response.writeHead(200 , {
//         'content-Type' : 'text/html',
//         'my-Header' : 'hello world'
//     });
//     response.end(html.replace('{{%content%}}' , 'you are in home page'))
//    }else if(path.toLocaleLowerCase() === '/about'){
//     response.writeHead(200);
//     response.end(html.replace('{{%content%}}' , 'you are in about page'));
//    }else if(path.toLocaleLowerCase() === '/contact'){
//     response.writeHead(200);
//     response.end(html.replace('{{%content%}}' , 'you are in contact page'));
//    }else if(path.toLocaleLowerCase() === '/product'){
//     response.writeHead(200 , {
//             'content-Type': 'application/json'
//         });
//         response.end('you are in product page')
//         console.log(products)
    
//    }
   
//    else {
//     response.writeHead(404);
//     response.end(html.replace('{{%content%}}' , 'page not found'));
//    }
// })

// server.listen(8000 , '127.0.0.1' ,  ()=>{
//     console.log("server has started");
    
// })


//////////////////////////////////////////////////////////////////////
//transforming JSON data into html
// const html = fs.readFileSync('./template/index.html' , 'utf-8') // this is used to connect a html page that was created in template folder
// let products = JSON.parse(fs.readFileSync('./data/products.json' , 'utf-8'));
// let productListHtml = fs.readFileSync('./template/productlist.html' , 'utf-8');


// let productHtmlArray =  products.map((prod) =>{                                    // we store  the data in a variable because afterr iteration the map method returns a new array with the replaced elements
//     let output = productListHtml.replace('{{%IMAGE%}}' , prod.productImage);
//    output =  output.replace('{{%NAME%}}' , prod.name );
//     output =  output.replace('{{%MODELNAME%}}' , prod.modelName );
//      output =  output.replace('{{%MODELNO%}}' , prod.modelNumber );
//       output =  output.replace('{{%SIZE%}}' , prod.size );
//       output =  output.replace('{{%CAMERA%}}' , prod.camera );
//       output =  output.replace('{{%PRICE%}}' , prod.price );
//       output =  output.replace('{{%COLOR%}}' , prod.color );
// return output;
// })                                                                                // we use map function to loop over each object in an array

// const server = http.createServer((request , response)=>{
//    let path = request.url;
//    if(path === '/' || path.toLocaleLowerCase() === '/home'){
//     response.writeHead(200 , {
//         'content-Type' : 'text/html',
//         'my-Header' : 'hello world'
//     });
//     response.end(html.replace('{{%content%}}' , 'you are in the home page'))
//    }else if(path.toLocaleLowerCase() === '/about'){
//     response.writeHead(200);
//     response.end(html.replace('{{%content%}}' , 'you are in about page'));
//    }else if(path.toLocaleLowerCase() === '/contact'){
//     response.writeHead(200);
//     response.end(html.replace('{{%content%}}' , 'you are in contact page'));
//    }else if(path.toLocaleLowerCase() === '/product'){
//     let productResponseHtml = html.replace('{{%content%}}' , productHtmlArray.join(',') )
//     response.writeHead(200 , {
//             'content-Type': 'text/html'
//         });
//         response.end(productResponseHtml)
        // console.log(productHtmlArray.join(','));                                                // join is used for joing the elements to a single value
    
//    }
   
//    else {
//     response.writeHead(404);
//     response.end(html.replace('{{%content%}}' , 'page not found'));
//    }
// })

// server.listen(8000 , '127.0.0.1' ,  ()=>{
//     console.log("server has started");
    
// })


////////////////////////////////////////////////////////////////////////////////////
// parsing query string from URL 
// const url = require('url');
// const html = fs.readFileSync('./template/index.html' , 'utf-8') // this is used to connect a html page that was created in template folder
// let products = JSON.parse(fs.readFileSync('./data/products.json' , 'utf-8'));
// let productListHtml = fs.readFileSync('./template/productlist.html' , 'utf-8');


// let productHtmlArray =  products.map((prod) =>{                                    // we store  the data in a variable because afterr iteration the map method returns a new array with the replaced elements
//     let output = productListHtml.replace('{{%IMAGE%}}' , prod.productImage);
//    output =  output.replace('{{%NAME%}}' , prod.name );
//     output =  output.replace('{{%MODELNAME%}}' , prod.modelName );
//      output =  output.replace('{{%MODELNO%}}' , prod.modelNumber );
//       output =  output.replace('{{%SIZE%}}' , prod.size );
//       output =  output.replace('{{%CAMERA%}}' , prod.camera );
//       output =  output.replace('{{%PRICE%}}' , prod.price );
//       output =  output.replace('{{%COLOR%}}' , prod.color );
//       output =  output.replace('{{%ID%}}' , prod.id );
// return output;
// })                                                                                // we use map function to loop over each object in an array

// const server = http.createServer((request , response)=>{
//     let {query , pathname : path} = url.parse(request.url , true)                        // here object destructuring is done in order to take the properties of the url (eg: {query , pathname} in this case) from the url object
    //console.log(x);
   //let path = request.url;
//    if(path === '/' || path.toLocaleLowerCase() === '/home'){
//     response.writeHead(200 , {
//         'content-Type' : 'text/html',
//         'my-Header' : 'hello world'
//     });
//     response.end(html.replace('{{%content%}}' , 'you are in the home page'))
//    }else if(path.toLocaleLowerCase() === '/about'){
//     response.writeHead(200);
//     response.end(html.replace('{{%content%}}' , 'you are in about page'));
//    }else if(path.toLocaleLowerCase() === '/contact'){
//     response.writeHead(200);
//     response.end(html.replace('{{%content%}}' , 'you are in contact page'));
//    }else if(path.toLocaleLowerCase() === '/product'){
//     if(!query.id){
//     let productResponseHtml = html.replace('{{%content%}}' , productHtmlArray.join(',') )
//     response.writeHead(200 , {
//             'content-Type': 'text/html'
//         });
//         response.end(productResponseHtml)
//         console.log(productHtmlArray.join(','));                                                // join is used for joing the elements to a single value
    
//    }else{
//     response.end('this is a product with id = ' + query.id);
//    }
// }
   
//    else {
//     response.writeHead(404);
//     response.end(html.replace('{{%content%}}' , 'page not found'));
//    }
// })

// server.listen(8000 , '127.0.0.1' ,  ()=>{
//     console.log("server has started");
    
// })