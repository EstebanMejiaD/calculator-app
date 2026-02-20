import CalculatorButton from "@/components/CalculatorButton";
import ThemeText from "@/components/ThemeText";
import { Colors } from "@/constants/Colors";
import { useCalculator } from "@/hooks/useCalculator";
import { globalStyles } from "@/styles/global-styles";
import React from "react";
import { View } from "react-native";

const CalculatorApp = () => {
  const {
    formula,
    prevNumber,
    buildNumber,
    clean,
    toggleSign,
    deleteLast,
    divideOperation,
    multiplyOperation,
    subtractOperation,
    addOperation,
    calculateSubResult,
    calculateResult,
  } = useCalculator();

  return (
    <View style={globalStyles.calculatorContainer}>
      {/* Resultados */}
      <View style={{ paddingHorizontal: 30, paddingBottom: 20 }}>
        <ThemeText variant="h1">{formula}</ThemeText>
        {formula === prevNumber ? (
          <ThemeText variant="h2"> </ThemeText>
        ) : (
          <ThemeText variant="h2">{prevNumber}</ThemeText>
        )}
      </View>

      {/* Filas de botones */}
      <View style={globalStyles.row}>
        <CalculatorButton
          lable="C"
          blackText
          color={Colors.lightGray}
          onPress={clean}
        />
        <CalculatorButton
          lable="+/-"
          blackText
          color={Colors.lightGray}
          onPress={toggleSign}
        />
        <CalculatorButton
          lable="del"
          blackText
          color={Colors.lightGray}
          onPress={deleteLast}
        />
        <CalculatorButton
          lable="÷"
          color={Colors.orange}
          onPress={divideOperation}
        />
      </View>

      {/* Filas de botones */}
      <View style={globalStyles.row}>
        <CalculatorButton lable="7" onPress={() => buildNumber("7")} />
        <CalculatorButton lable="8" onPress={() => buildNumber("8")} />
        <CalculatorButton lable="9" onPress={() => buildNumber("9")} />
        <CalculatorButton
          lable="X"
          color={Colors.orange}
          onPress={multiplyOperation}
        />
      </View>

      {/* Filas de botones */}
      <View style={globalStyles.row}>
        <CalculatorButton lable="4" onPress={() => buildNumber("4")} />
        <CalculatorButton lable="5" onPress={() => buildNumber("5")} />
        <CalculatorButton lable="6" onPress={() => buildNumber("6")} />
        <CalculatorButton
          lable="-"
          color={Colors.orange}
          onPress={subtractOperation}
        />
      </View>

      {/* Filas de botones */}
      <View style={globalStyles.row}>
        <CalculatorButton lable="1" onPress={() => buildNumber("1")} />
        <CalculatorButton lable="2" onPress={() => buildNumber("2")} />
        <CalculatorButton lable="3" onPress={() => buildNumber("3")} />
        <CalculatorButton
          lable="+"
          color={Colors.orange}
          onPress={addOperation}
        />
      </View>

      {/* Filas de botones */}
      <View style={globalStyles.row}>
        <CalculatorButton
          lable="0"
          doubleSize
          onPress={() => buildNumber("0")}
        />
        <CalculatorButton lable="." onPress={() => buildNumber(".")} />
        <CalculatorButton
          lable="="
          color={Colors.orange}
          onPress={calculateResult}
        />
      </View>
    </View>
  );
};

export default CalculatorApp;
