function convertir(valor,tipo){
	const conversiones={
		KmMillas: (v) => (v/1.609),
		FarCel: (v) => ((v *9 /5) + 32),
		KgLb: (v) =>(v * 2.20462),
		DlCm3:(v) => (v * 100),
	};
	return conversiones[tipo] (valor);
}
document.getElementById("calcular").addEventListener("click", function(){
	const valor1 = parseFloat(document.getElementById("valor1").value);
	const tipoconversion = document.getElementById("conversion").value;
	const valor2 = convertir(valor1,tipoconversion);
	document.getElementById("valor2").textContent = isNaN(valor2) ? "Missigno" : valor2.toFixed(2);
})