//zona = "popayan"
/*sena =adso*/
console.log("sena"); 
console.log("comercio");
console.log("  # ");
console.log(" ### ");
console.log("##### ");

//variables 
var nombre = "juan";
let casa = "grande";
const PI = 3.14; 

let cajaDeFernando = "carro";
console.log(cajaDeFernando);

/* errores de sintaxis
let 1nombre = "juan";
let c="2562"
let c-sena = "adso"
let caja de ana = "moto";
let cda = "main2"*/

//lo que si se puede 
let caja_de_Fernando = "casa";
let cajaDeFernando01 = "moto";
let Idusuario = 12345;
let Id_usuario01 = 67890;


// operadores
/* + - / % * ++ -- */
let suma = 8 + 2;
let resta = 8 - 2;
let multiplicacion = 8 * 2;
let division = 8 / 2;
console.log(suma);
console.log(resta);
console.log(multiplicacion);
console.log(division);
 
let nombre_persona = "ana"; //string
let fecha_reporte = "2024-06-10"; //date
let pregunta = true; //boolean
let variable01; //undefined
let variable02 = null; //valor nulo
let var03 = "256gag";

//object 
const aprendiz = {
    nombre: "juan",
    edad: 18,
    tipo_sede: "comercio",
    saludar: function() {
        console.log("hola, mi nombre es " + this.nombre);
        
    }
};
console.log(aprendiz.nombre);
aprendiz.saludar();

// arreglo
let frutas = ["manzana", "pera", "uva", "fresa"];
console.log(frutas);
console.log(frutas[2]);

let numeros = ["10", "20", "30", "40", "50"]; // resultado 4
console.log(numeros);
console.log(numeros[4]);

let aprendices = ["andres", "carlos", "maria", "pablo", "raul"]; // resultado 3
console.log(aprendices);
console.log(aprendices[3]);

// TALLER 
//1
let a = 10;
let b = 45; 
console.log("suma: " + (a + b));
console.log("resta: " + (a - b));
console.log("multiplicacion: " + (a * b));
console.log("division: " + (a / b));
console.log("modulo: " + (a % b));



 //2 
let nombre_usuario = "laura";
let edad_usuario = 25;
let activo = true;
console.log("mi nombre es " + nombre_usuario + ", tengo " + edad_usuario + " estado: " + activo);

//3
let x = 4;
let y = 5;
console.log("multiplicacion: " + (x * y));

//Reto 1 hacer una calculadora 
let num1 = Number(prompt("ingrese el primer numero"));
let operacion = prompt("ingrese la operacion (+, -, *, /, %)");
let num2 = Number(prompt("ingrese el segundo numero"))
let resultado = eval("num1 " + operacion + " num2");
alert("resultado: " + resultado);

// Reto 2 promedio de notas
let nota1 = Number(prompt("ingrese la primera nota"));
let nota2 = Number(prompt("ingrese la segunda nota"));
let nota3 = Number(prompt("ingrese la tercera nota"));
let nota4 = Number(prompt("ingrese la cuarta nota"));
let nota5 = Number(prompt("ingrese la quinta nota"));
let operacion_1 = (nota1 + nota2 + nota3 + nota4 + nota5) / 5;
alert("el promedio de las notas es: " + resultado);


// Reto 3 objeto estudiante
let estudiante1 = [
    {
        nombre: "andres",
        edad: 20,
        materias: ["matematicas", "fisica", "quimica"],
        mostrarInfo: function() {
            console.log("nombre: " + this.nombre);
            console.log("edad: " + this.edad);
            console.log("materias: " + this.materias.join(", "));
            console.log("-------------------");
        }
    },
    {
        nombre: "maria",
        edad: 22,
        materias: ["biologia", "quimica", "historia"],
        mostrarInfo: function() {
            console.log("nombre: " + this.nombre);
            console.log("edad: " + this.edad);
            console.log("materias: " + this.materias.join(", "));
            console.log("-------------------");
        }    
    }
];

// Mostrar la información de cada estudiante
estudiante1.forEach(function(estudiante) {
    estudiante1.mostrarInfo();
});

// Reto 4: Mayor y menor //
function mayorMenor(arr) {
  return {
    mayor: Math.max(...arr),
    menor: Math.min(...arr)
  };
}
console.log("Mayor y menor:", mayorMenor([8, 3, 15, 2, 10]));

// Reto 5: Ingreso de datos //

let nombreU = prompt("Ingrese su nombre:");
let edadU = prompt("Ingrese su edad:");
let telefono = prompt("Ingrese su teléfono:");
let peso = prompt("Ingrese su peso:");

console.log(`Usuario: ${nombreU}, edad: ${edadU}, Teléfono: ${telefono}, Peso: ${peso}`);
// 6. Conversión Implícita//
// Ejercicio 1: Concatenación automática//
let a1 = "10" + 5;
console.log(a1);
console.log(typeof a1);

// Ejercicio 2: Operaciones aritméticas mixtas//
let b1 = "20" - 5;
let c1 = "10" * "2";
let d1 = "50" / "5";
console.log(b1, c1, d1);

// Ejercicio 3: Comparaciones
console.log(5 == "5");   
console.log(5 === "5");  
console.log(false == 0); 
console.log(false === 0);

// 7. Conversión Explícita

// Ejercicio 4: De cadena a número// 
let x = "123";
let y = "45.6";
let z = "Hola";

console.log(Number(x));
console.log(parseInt(y));
console.log(parseFloat(y));
console.log(Number(z));

// Ejercicio 5: De número a cadena
let num = 250;
console.log(String(num));
console.log(num.toString());


