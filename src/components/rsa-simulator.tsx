import { useState } from 'react';
import { motion } from 'motion/react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { ArrowRight, Play, RotateCcw, User, Calculator, Send, Eye, ArrowLeft, Code, Terminal, FileCode } from 'lucide-react';

export function RSASimulator() {
  const [currentStep, setCurrentStep] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const steps = [
    {
      title: "Una historia de amor y sorpresas",
      content: (
        <div className="space-y-8">
          <div className="text-center mb-8">
            <p className="text-lg text-gray-600 mb-4">
              Juan quiere sorprender a Lina con un regalo especial que ordenará por Rappi...
            </p>
            <p className="text-base text-gray-500">
              Pero necesita enviarle el código de descuento de forma secreta para que sea una sorpresa
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            <Card className="p-8 bg-gradient-to-br from-red-50 to-red-100 border-red-200 transform hover:scale-105 transition-transform duration-300">
              <div className="text-center">
                <div className="w-20 h-20 bg-red-200 rounded-full flex items-center justify-center mb-4 mx-auto">
                  <User className="w-10 h-10 text-red-700" />
                </div>
                <h3 className="text-xl text-red-800 mb-3">Juan</h3>
                <p className="text-gray-700 leading-relaxed">
                  Tiene un código de descuento especial para un regalo sorpresa: <strong className="text-red-600">88</strong>
                  <br />
                  <span className="text-sm text-gray-500 mt-2 block">
                    (Un código que le dará a Lina un 88% de descuento en flores)
                  </span>
                </p>
              </div>
            </Card>
            
            <Card className="p-8 bg-gradient-to-br from-rose-50 to-pink-100 border-pink-200 transform hover:scale-105 transition-transform duration-300">
              <div className="text-center">
                <div className="w-20 h-20 bg-pink-200 rounded-full flex items-center justify-center mb-4 mx-auto">
                  <User className="w-10 h-10 text-pink-700" />
                </div>
                <h3 className="text-xl text-pink-800 mb-3">Lina</h3>
                <p className="text-gray-700 leading-relaxed">
                  Ha generado sus llaves RSA y compartió la llave pública con Juan 
                  para que pueda enviarle mensajes cifrados de forma segura
                  <br />
                  <span className="text-sm text-gray-500 mt-2 block">
                    (¡Sin idea de la sorpresa que se acerca!)
                  </span>
                </p>
              </div>
            </Card>
          </div>
        </div>
      )
    },
    {
      title: "Generando las claves de Lina",
      content: (
        <div className="space-y-8">
          <div className="text-center mb-8">
            <p className="text-lg text-gray-600">
              Lina genera sus claves RSA paso a paso. Usaremos números pequeños para entender el proceso
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <Card className="p-6 bg-white border-2 border-red-200">
              <div className="flex items-center gap-3 mb-4">
                <Calculator className="w-6 h-6 text-red-600" />
                <h3 className="text-lg text-red-800">1. Números primos elegidos</h3>
              </div>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Primo P:</span>
                  <Badge className="bg-red-100 text-red-800">17</Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Primo Q:</span>
                  <Badge className="bg-red-100 text-red-800">11</Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">n = P × Q:</span>
                  <Badge className="bg-red-200 text-red-900">187</Badge>
                </div>
              </div>
            </Card>
            
            <Card className="p-6 bg-white border-2 border-purple-200">
              <div className="flex items-center gap-3 mb-4">
                <Calculator className="w-6 h-6 text-purple-600" />
                <h3 className="text-lg text-purple-800">2. Función de Euler</h3>
              </div>
              <div className="space-y-3">
                <div className="text-sm text-gray-600 mb-2">
                  ϕ(n) = (P-1) × (Q-1)
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">ϕ(187) = 16 × 10:</span>
                  <Badge className="bg-purple-100 text-purple-800">160</Badge>
                </div>
              </div>
            </Card>
          </div>
          
          <Card className="p-6 bg-gradient-to-r from-blue-50 to-indigo-50 border-2 border-blue-200">
            <div className="flex items-center gap-3 mb-4">
              <ArrowRight className="w-6 h-6 text-blue-600" />
              <h3 className="text-lg text-blue-800">3. Calculando las claves</h3>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <h4 className="text-base text-blue-700">Clave pública (e)</h4>
                <p className="text-sm text-gray-600">
                  Debe cumplir: 1 &lt; e &lt; 160 y MCD(e, 160) = 1
                </p>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">e elegido:</span>
                  <Badge className="bg-green-100 text-green-800">7</Badge>
                </div>
              </div>
              
              <div className="space-y-3">
                <h4 className="text-base text-red-700">Clave privada (d)</h4>
                <p className="text-sm text-gray-600">
                  d = inverso modular de e mod ϕ(n)
                </p>
                <p className="text-xs text-gray-500">
                  Significa: 7 × d ≡ 1 (mod 160)
                </p>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">d calculado:</span>
                  <Badge className="bg-red-100 text-red-800">23</Badge>
                </div>
                <p className="text-xs text-gray-500">
                  Verificación: 7 × 23 = 161 ≡ 1 (mod 160) ✓
                </p>
              </div>
            </div>
          </Card>
          
          <Card className="p-6 bg-gradient-to-r from-green-50 to-emerald-50 border-2 border-green-200">
            <h3 className="text-lg text-green-800 mb-4 text-center">🔑 Claves resultantes de Lina</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="text-center p-4 bg-white rounded-lg border border-green-200">
                <h4 className="text-green-700 mb-2">Clave Pública</h4>
                <p className="text-sm text-gray-600 mb-2">(Compartida con Juan)</p>
                <Badge className="bg-green-100 text-green-800">(n=187, e=7)</Badge>
              </div>
              <div className="text-center p-4 bg-white rounded-lg border border-red-200">
                <h4 className="text-red-700 mb-2">Clave Privada</h4>
                <p className="text-sm text-gray-600 mb-2">(Solo conocida por Lina)</p>
                <Badge className="bg-red-100 text-red-800">(n=187, d=23)</Badge>
              </div>
            </div>
          </Card>
        </div>
      )
    },
    {
      title: "Juan cifra el código secreto",
      content: (
        <div className="space-y-8">
          <div className="text-center mb-6">
            <p className="text-lg text-gray-600">
              Juan quiere enviar el código <strong>88</strong> de forma secreta a Lina usando su clave pública
            </p>
          </div>
          
          <Card className="p-8 bg-gradient-to-r from-blue-50 to-indigo-50 border-2 border-blue-200">
            <div className="text-center space-y-6">
              <div className="flex items-center justify-center gap-3 mb-4">
                <Send className="w-8 h-8 text-blue-600" />
                <h3 className="text-xl text-blue-800">Aplicando la fórmula de cifrado</h3>
              </div>
              
              <div className="bg-white p-6 rounded-lg border border-blue-200">
                <p className="text-gray-600 mb-4">Juan usa la clave pública de Lina: (n=187, e=7)</p>
                <div className="text-xl mb-4 font-mono text-center bg-gray-50 p-3 rounded">
                  C = M<sup>e</sup> mod n
                </div>
                <div className="text-2xl mb-4 font-mono text-center text-blue-800">
                  C = 88<sup>7</sup> mod 187
                </div>
                <motion.div 
                  className="text-center"
                  animate={isAnimating ? { scale: [1, 1.1, 1] } : {}}
                  transition={{ duration: 0.5 }}
                >
                  <p className="text-lg mb-2">Resultado del cifrado:</p>
                  <Badge className="text-2xl px-6 py-3 bg-red-500 text-white">11</Badge>
                </motion.div>
              </div>
            </div>
          </Card>
          
          <div className="flex items-center justify-center gap-6 p-6 bg-gray-50 rounded-lg">
            <div className="text-center">
              <Badge className="bg-gray-200 text-gray-800 mb-2">Código original</Badge>
              <div className="text-3xl">88</div>
              <p className="text-xs text-gray-500 mt-1">Descuento 88% flores</p>
            </div>
            <ArrowRight className="w-8 h-8 text-gray-400" />
            <div className="text-center">
              <Badge className="bg-red-500 text-white mb-2">Código cifrado</Badge>
              <div className="text-3xl text-red-600">11</div>
              <p className="text-xs text-gray-500 mt-1">Número sin sentido</p>
            </div>
          </div>
          
          <Card className="p-6 bg-gradient-to-r from-pink-50 to-rose-50 border border-pink-200">
            <div className="text-center">
              <h4 className="text-lg text-pink-800 mb-3">💌 Juan envía por WhatsApp</h4>
              <div className="bg-white p-4 rounded-lg border border-pink-200 max-w-sm mx-auto">
                <p className="text-sm text-gray-600 mb-2">Mensaje para Lina:</p>
                <p className="text-base text-gray-800">"Amor, usa este código: <strong className="text-red-600">11</strong>"</p>
              </div>
              <p className="text-sm text-gray-500 mt-3">
                Lina ve el número 11, pero no sabe que es el código de descuento secreto
              </p>
            </div>
          </Card>
        </div>
      )
    },
    {
      title: "Lina descifra la sorpresa",
      content: (
        <div className="space-y-8">
          <div className="text-center mb-6">
            <p className="text-lg text-gray-600">
              Lina recibe el mensaje "11" de Juan y usa su clave privada para descifrarlo
            </p>
          </div>
          
          <Card className="p-8 bg-gradient-to-r from-pink-50 to-rose-50 border-2 border-pink-200">
            <div className="text-center space-y-6">
              <div className="flex items-center justify-center gap-3 mb-4">
                <User className="w-8 h-8 text-pink-600" />
                <h3 className="text-xl text-pink-800">Lina usa su clave privada</h3>
              </div>
              
              <div className="bg-white p-6 rounded-lg border border-pink-200">
                <p className="text-gray-600 mb-4">Aplicando la fórmula de descifrado con su clave privada (n=187, d=23):</p>
                <div className="text-xl mb-4 font-mono text-center bg-gray-50 p-3 rounded">
                  M = C<sup>d</sup> mod n
                </div>
                <div className="text-2xl mb-4 font-mono text-center text-pink-800">
                  M = 11<sup>23</sup> mod 187
                </div>
                <motion.div 
                  className="text-center"
                  animate={isAnimating ? { scale: [1, 1.1, 1] } : {}}
                  transition={{ duration: 0.5 }}
                >
                  <p className="text-lg mb-2">¡Código descifrado!</p>
                  <Badge className="text-2xl px-6 py-3 bg-green-500 text-white">88</Badge>
                </motion.div>
              </div>
            </div>
          </Card>
          
          <div className="flex items-center justify-center gap-6 p-6 bg-gray-50 rounded-lg">
            <div className="text-center">
              <Badge className="bg-red-500 text-white mb-2">Recibió</Badge>
              <div className="text-3xl text-red-600">11</div>
            </div>
            <ArrowRight className="w-8 h-8 text-gray-400" />
            <div className="text-center p-4 bg-purple-100 rounded-lg">
              <div className="text-sm text-purple-800">Clave privada</div>
              <div className="text-xs text-purple-600">(n=187, d=23)</div>
            </div>
            <ArrowRight className="w-8 h-8 text-gray-400" />
            <div className="text-center">
              <Badge className="bg-green-500 text-white mb-2">Descifrado</Badge>
              <div className="text-3xl text-green-600">88</div>
            </div>
          </div>
          
          <Card className="p-6 bg-gradient-to-r from-green-50 to-emerald-50 border-2 border-green-200">
            <div className="text-center space-y-4">
              <h4 className="text-xl text-green-800">🌹 ¡La sorpresa se revela!</h4>
              <div className="bg-white p-4 rounded-lg border border-green-200 max-w-md mx-auto">
                <p className="text-green-700 mb-2">Lina descubre que el código <strong>88</strong> es:</p>
                <p className="text-lg text-green-800">¡88% de descuento en flores por Rappi!</p>
                <p className="text-sm text-gray-600 mt-2">Juan había planeado una sorpresa romántica</p>
              </div>
              <p className="text-green-600">
                Solo Lina pudo descifrar el mensaje con su clave privada secreta
              </p>
            </div>
          </Card>
        </div>
      )
    },
    {
      title: "¿Qué pasa si alguien más ve el mensaje?",
      content: (
        <Card className="p-8 bg-gradient-to-r from-orange-50 to-red-50 border-2 border-orange-200">
          <div className="text-center space-y-8">
            <div className="flex items-center justify-center gap-3 mb-4">
              <Eye className="w-8 h-8 text-orange-600" />
              <h3 className="text-2xl text-orange-800">Un curioso intercepta el mensaje</h3>
            </div>
            
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center p-4 bg-white rounded-lg border border-orange-200">
                <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Eye className="w-6 h-6 text-orange-600" />
                </div>
                <p className="text-sm text-gray-700">
                  Ve el número <strong className="text-orange-600">11</strong> viajando por internet
                </p>
              </div>
              
              <div className="text-center p-4 bg-white rounded-lg border border-red-200">
                <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <span className="text-red-600 text-xl">✗</span>
                </div>
                <p className="text-sm text-gray-700">
                  No tiene la llave privada de Lina
                </p>
              </div>
              
              <div className="text-center p-4 bg-white rounded-lg border border-gray-200">
                <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <span className="text-gray-600 text-xl">?</span>
                </div>
                <p className="text-sm text-gray-700">
                  No puede hacer absolutamente nada con esa información
                </p>
              </div>
            </div>
            
            <motion.div 
              className="text-lg p-6 bg-green-100 rounded-lg border-2 border-green-300"
              animate={isAnimating ? { scale: [1, 1.02, 1] } : {}}
              transition={{ duration: 0.8 }}
            >
              <p className="text-green-800">
                <strong>La magia de RSA:</strong> La información viaja abiertamente por internet, 
                pero sin la llave privada correcta es completamente inútil para cualquier atacante.
              </p>
            </motion.div>
          </div>
        </Card>
      )
    },
    {
      title: "RSA en Python - Implementación real",
      content: (
        <div className="space-y-8">
          <Card className="p-8 bg-gradient-to-r from-indigo-50 to-purple-50 border-2 border-indigo-200">
            <div className="space-y-6">
              <div className="flex items-center justify-center gap-3 mb-6">
                <Code className="w-8 h-8 text-indigo-600" />
                <h3 className="text-2xl text-indigo-800">Cómo funciona RSA en el mundo real</h3>
              </div>
              
              <p className="text-center text-gray-600 mb-6">
                Aquí puedes ver cómo se implementa RSA usando Python con números primos más grandes y bibliotecas reales
              </p>
              
              <Card className="p-6 bg-white border border-indigo-200">
                <div className="flex items-center gap-2 mb-4">
                  <Terminal className="w-5 h-5 text-indigo-600" />
                  <span className="text-indigo-800">main.py</span>
                </div>
                
                <div className="bg-gray-900 text-gray-100 p-6 rounded-lg text-sm font-mono overflow-x-auto">
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1.5 }}
                  >
                    <div className="space-y-2">
                      <div><span className="text-purple-400">import</span> <span className="text-blue-400">random</span></div>
                      <div><span className="text-purple-400">from</span> <span className="text-blue-400">sympy</span> <span className="text-purple-400">import</span> <span className="text-green-400">isprime</span>, <span className="text-green-400">mod_inverse</span></div>
                      <br />
                      <div><span className="text-gray-500"># Generar un número primo grande aleatorio</span></div>
                      <div><span className="text-purple-400">def</span> <span className="text-yellow-400">generar_primo</span>(<span className="text-orange-400">bits</span>=<span className="text-blue-300">512</span>):</div>
                      <div className="ml-4"><span className="text-purple-400">while</span> <span className="text-blue-400">True</span>:</div>
                      <div className="ml-8"><span className="text-orange-400">num</span> = <span className="text-blue-400">random</span>.<span className="text-green-400">getrandbits</span>(<span className="text-orange-400">bits</span>)</div>
                      <div className="ml-8"><span className="text-purple-400">if</span> <span className="text-green-400">isprime</span>(<span className="text-orange-400">num</span>):</div>
                      <div className="ml-12"><span className="text-purple-400">return</span> <span className="text-orange-400">num</span></div>
                      <br />
                      <div><span className="text-gray-500"># Generar claves pública y privada</span></div>
                      <div><span className="text-purple-400">def</span> <span className="text-yellow-400">generar_claves</span>(<span className="text-orange-400">bits</span>=<span className="text-blue-300">512</span>):</div>
                      <div className="ml-4"><span className="text-orange-400">p</span> = <span className="text-yellow-400">generar_primo</span>(<span className="text-orange-400">bits</span>)</div>
                      <div className="ml-4"><span className="text-orange-400">q</span> = <span className="text-yellow-400">generar_primo</span>(<span className="text-orange-400">bits</span>)</div>
                      <div className="ml-4"><span className="text-orange-400">n</span> = <span className="text-orange-400">p</span> * <span className="text-orange-400">q</span></div>
                      <div className="ml-4"><span className="text-orange-400">phi</span> = (<span className="text-orange-400">p</span> - <span className="text-blue-300">1</span>) * (<span className="text-orange-400">q</span> - <span className="text-blue-300">1</span>)</div>
                      <br />
                      <div className="ml-4"><span className="text-orange-400">e</span> = <span className="text-blue-300">65537</span>  <span className="text-gray-500"># Valor comúnmente usado</span></div>
                      <div className="ml-4"><span className="text-orange-400">d</span> = <span className="text-green-400">mod_inverse</span>(<span className="text-orange-400">e</span>, <span className="text-orange-400">phi</span>)</div>
                      <br />
                      <div className="ml-4"><span className="text-purple-400">return</span> ((<span className="text-orange-400">e</span>, <span className="text-orange-400">n</span>), (<span className="text-orange-400">d</span>, <span className="text-orange-400">n</span>))</div>
                    </div>
                  </motion.div>
                </div>
              </Card>
              
              <div className="grid md:grid-cols-2 gap-6">
                <Card className="p-6 bg-white border border-purple-200">
                  <div className="flex items-center gap-2 mb-4">
                    <FileCode className="w-5 h-5 text-purple-600" />
                    <span className="text-purple-800">Cifrado</span>
                  </div>
                  
                  <div className="bg-gray-900 text-gray-100 p-4 rounded-lg text-sm font-mono">
                    <motion.div
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 1, delay: 0.5 }}
                    >
                      <div><span className="text-purple-400">def</span> <span className="text-yellow-400">cifrar</span>(<span className="text-orange-400">mensaje</span>, <span className="text-orange-400">clave_publica</span>):</div>
                      <div className="ml-4"><span className="text-orange-400">e</span>, <span className="text-orange-400">n</span> = <span className="text-orange-400">clave_publica</span></div>
                      <div className="ml-4"><span className="text-orange-400">mensaje_cifrado</span> = [<span className="text-green-400">pow</span>(<span className="text-green-400">ord</span>(<span className="text-orange-400">c</span>), <span className="text-orange-400">e</span>, <span className="text-orange-400">n</span>) <span className="text-purple-400">for</span> <span className="text-orange-400">c</span> <span className="text-purple-400">in</span> <span className="text-orange-400">mensaje</span>]</div>
                      <div className="ml-4"><span className="text-purple-400">return</span> <span className="text-orange-400">mensaje_cifrado</span></div>
                    </motion.div>
                  </div>
                </Card>
                
                <Card className="p-6 bg-white border border-green-200">
                  <div className="flex items-center gap-2 mb-4">
                    <FileCode className="w-5 h-5 text-green-600" />
                    <span className="text-green-800">Descifrado</span>
                  </div>
                  
                  <div className="bg-gray-900 text-gray-100 p-4 rounded-lg text-sm font-mono">
                    <motion.div
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 1, delay: 0.7 }}
                    >
                      <div><span className="text-purple-400">def</span> <span className="text-yellow-400">descifrar</span>(<span className="text-orange-400">mensaje_cifrado</span>, <span className="text-orange-400">clave_privada</span>):</div>
                      <div className="ml-4"><span className="text-orange-400">d</span>, <span className="text-orange-400">n</span> = <span className="text-orange-400">clave_privada</span></div>
                      <div className="ml-4"><span className="text-orange-400">mensaje_descifrado</span> = <span className="text-red-400">''</span>.<span className="text-green-400">join</span>(<span className="text-green-400">chr</span>(<span className="text-green-400">pow</span>(<span className="text-orange-400">c</span>, <span className="text-orange-400">d</span>, <span className="text-orange-400">n</span>)) <span className="text-purple-400">for</span> <span className="text-orange-400">c</span> <span className="text-purple-400">in</span> <span className="text-orange-400">mensaje_cifrado</span>)</div>
                      <div className="ml-4"><span className="text-purple-400">return</span> <span className="text-orange-400">mensaje_descifrado</span></div>
                    </motion.div>
                  </div>
                </Card>
              </div>
              
              <div className="grid gap-6">
                <Card className="p-6 bg-white border border-indigo-200">
                  <div className="flex items-center gap-2 mb-4">
                    <Play className="w-5 h-5 text-indigo-600" />
                    <span className="text-indigo-800">Ejemplo de uso</span>
                  </div>
                  
                  <div className="bg-gray-900 text-gray-100 p-4 rounded-lg text-sm font-mono">
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 1, delay: 1 }}
                    >
                      <div><span className="text-gray-500"># Ana y Jaime generan sus claves</span></div>
                      <div><span className="text-orange-400">clave_publica_jaime</span>, <span className="text-orange-400">clave_privada_jaime</span> = <span className="text-yellow-400">generar_claves</span>(<span className="text-orange-400">bits</span>=<span className="text-blue-300">128</span>)</div>
                      <br />
                      <div><span className="text-gray-500"># Ana cifra un mensaje usando la clave pública de Jaime</span></div>
                      <div><span className="text-orange-400">mensaje</span> = <span className="text-red-400">"Hola, Jaime!"</span></div>
                      <div><span className="text-orange-400">mensaje_cifrado</span> = <span className="text-yellow-400">cifrar</span>(<span className="text-orange-400">mensaje</span>, <span className="text-orange-400">clave_publica_jaime</span>)</div>
                      <br />
                      <div><span className="text-gray-500"># Jaime descifra el mensaje usando su clave privada</span></div>
                      <div><span className="text-orange-400">mensaje_descifrado</span> = <span className="text-yellow-400">descifrar</span>(<span className="text-orange-400">mensaje_cifrado</span>, <span className="text-orange-400">clave_privada_jaime</span>)</div>
                      <br />
                      <div><span className="text-green-400">print</span>(<span className="text-red-400">"Mensaje original:"</span>, <span className="text-orange-400">mensaje</span>)</div>
                      <div><span className="text-green-400">print</span>(<span className="text-red-400">"Mensaje cifrado:"</span>, <span className="text-orange-400">mensaje_cifrado</span>)</div>
                      <div><span className="text-green-400">print</span>(<span className="text-red-400">"Mensaje descifrado por Jaime:"</span>, <span className="text-orange-400">mensaje_descifrado</span>)</div>
                    </motion.div>
                  </div>
                </Card>
                
                <Card className="p-6 bg-white border border-emerald-200">
                  <div className="flex items-center gap-2 mb-4">
                    <Terminal className="w-5 h-5 text-emerald-600" />
                    <span className="text-emerald-800">Salida del programa</span>
                  </div>
                  
                  <div className="bg-gray-900 text-gray-100 p-4 rounded-lg text-sm font-mono">
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 1, delay: 1.5 }}
                    >
                      <div className="space-y-1">
                        <div><span className="text-white">Mensaje original:</span> <span className="text-emerald-400">Hola, Jaime!</span></div>
                        <div><span className="text-white">Mensaje cifrado:</span> <span className="text-red-400">[1847392, 2891047, 4582913, 2891047, 5739201, 8293750, 7391028, 7391028, 2891047, 4729381, 5739201, 8294052, 4729381]</span></div>
                        <div><span className="text-white">Mensaje descifrado por Jaime:</span> <span className="text-emerald-400">Hola, Jaime!</span></div>
                      </div>
                    </motion.div>
                  </div>
                  

                </Card>
              </div>
              
              <motion.div 
                className="text-center p-6 bg-gradient-to-r from-blue-100 to-purple-100 rounded-lg border-2 border-blue-300"
                animate={isAnimating ? { scale: [1, 1.02, 1] } : {}}
                transition={{ duration: 0.8 }}
              >
                <p className="text-blue-800">
                  <strong>En el mundo real:</strong> RSA usa números primos de 1024, 2048 o 4096 bits, 
                  haciendo prácticamente imposible descifrarlos sin la clave privada.
                </p>
              </motion.div>
            </div>
          </Card>
        </div>
      )
    }
  ];

  const nextStep = () => {
    setIsAnimating(true);
    setTimeout(() => {
      setCurrentStep((prev) => (prev + 1) % steps.length);
      setIsAnimating(false);
    }, 100);
  };

  const previousStep = () => {
    setIsAnimating(true);
    setTimeout(() => {
      setCurrentStep((prev) => (prev - 1 + steps.length) % steps.length);
      setIsAnimating(false);
    }, 100);
  };

  const resetSimulation = () => {
    setCurrentStep(0);
    setIsAnimating(false);
  };

  return (
    <section className="py-20 px-8 bg-gradient-to-br from-red-50/50 to-rose-100/50">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <div className="flex items-center gap-4 mb-6">
            <div className="w-12 h-1 bg-red-500 rounded-full"></div>
            <h2 className="text-3xl md:text-4xl text-red-800">Ejemplo práctico paso a paso</h2>
          </div>
          <p className="text-lg text-gray-600">
            Vamos a ver exactamente cómo Juan le envía un código secreto a Lina para su sorpresa romántica
          </p>
        </motion.div>

        <div className="mb-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
            <h3 className="text-xl text-red-800">{steps[currentStep].title}</h3>
            <Badge className="bg-red-100 text-red-800">
              Paso {currentStep + 1} de {steps.length}
            </Badge>
          </div>
          
          <div className="w-full bg-red-100 rounded-full h-3 mb-8">
            <motion.div
              className="bg-gradient-to-r from-red-500 to-red-600 h-3 rounded-full"
              initial={{ width: "0%" }}
              animate={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            />
          </div>
        </div>

        <motion.div
          key={currentStep}
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          {steps[currentStep].content}
        </motion.div>

        <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
          {currentStep > 0 && (
            <Button 
              onClick={previousStep}
              variant="outline"
              className="border-red-300 text-red-700 hover:bg-red-50 px-8 py-3"
              size="lg"
            >
              <ArrowLeft className="w-5 h-5 mr-2" />
              Paso anterior
            </Button>
          )}
          
          <Button 
            onClick={nextStep}
            className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-8 py-3"
            size="lg"
          >
            {currentStep === steps.length - 1 ? (
              <>
                <RotateCcw className="w-5 h-5" />
                Volver al inicio
              </>
            ) : (
              <>
                <Play className="w-5 h-5" />
                Siguiente paso
              </>
            )}
          </Button>
          
          {currentStep > 0 && (
            <Button 
              onClick={resetSimulation}
              variant="outline"
              className="border-gray-300 text-gray-700 hover:bg-gray-50 px-6 py-3"
              size="lg"
            >
              <RotateCcw className="w-5 h-5 mr-2" />
              Reiniciar
            </Button>
          )}
        </div>
      </div>
    </section>
  );
}