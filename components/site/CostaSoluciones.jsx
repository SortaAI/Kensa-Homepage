'use client';
// "Soluciones" mega menu: the second way in, for visitors asking "is it for someone like me?".
// Left: situations in the clinic's own words. Right: types of clinic. Several situation pages
// don't exist yet; until they do, each points at the closest guide (see the overhaul doc).
import React from 'react';
import { link } from '@/lib/dc';
import { NavIcon } from './navIcons';
import { MENU_CSS } from './CostaMegaMenu';

const SITUATIONS = [
  ['Recepción saturada de WhatsApp', '/recursos/organizar-recepcion-varios-medicos/', 'inbox'],
  ['Pacientes que no regresan', '/contigo/', 'refresh'],
  ['Citas canceladas de último momento', '/recursos/cubrir-cancelaciones-citas-medicas/', 'clock'],
  ['Ya uso Doctoralia gratis', '/recursos/alternativa-a-doctoralia/', 'swap'],
  ['Papeleo en cada consulta', '/recursos/reducir-papeleo-consultorio/', 'clipboard'],
];

const CLINICS = [
  ['Consultorios independientes', '/para/consultorios-medicos/'],
  ['Clínicas con varias sucursales', '/recursos/agenda-consultorio-varios-doctores/'],
  ['Fisioterapia', '/para/fisioterapeutas/'],
  ['Ginecología', '/para/ginecologos/'],
  ['Pediatría', '/para/pediatras/'],
];

const MORE = [
  ['Psicología', '/para/psicologos/'],
  ['Dermatología', '/para/dermatologos/'],
  ['Nutrición', '/para/nutriologos/'],
  ['Clínicas dentales', '/para/clinicas-dentales/'],
  ['Clínicas estéticas', '/para/clinicas-esteticas/'],
];

export default function CostaSoluciones() {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: MENU_CSS }} />
      <div className="kn-mm" style={{ gridTemplateColumns: 'minmax(0,1fr)' }}>
        <div className="kn-mm__cols">
          <div>
            <h2 className="kn-mm__h" id="sol-sit">Por situación</h2>
            <ul aria-labelledby="sol-sit">
              {SITUATIONS.map(([name, href, icon]) => (
                <li key={name}>
                  <a className="kn-mm__it" href={link(href)} style={{ alignItems: 'center', padding: '8px 12px' }}>
                    <span className="kn-mm__ic" style={{ flexBasis: '34px', height: '34px' }}><NavIcon name={icon} /></span>
                    <b style={{ fontWeight: 500 }}>{name}</b>
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="kn-mm__h" id="sol-tipo">Por tipo de clínica</h2>
            <ul className="kn-mm__plain" aria-labelledby="sol-tipo">
              {CLINICS.map(([name, href]) => (
                <li key={name}><a href={link(href)}>{name}</a></li>
              ))}
            </ul>
          </div>
        </div>
        <div className="kn-mm__foot" style={{ marginTop: 0 }}>
          <span style={{ color: '#4B5D69' }}>Más especialidades:</span>
          {MORE.map(([name, href]) => (
            <a key={name} href={link(href)} style={{ marginLeft: 0, fontWeight: 400 }}>{name}</a>
          ))}
        </div>
      </div>
    </>
  );
}
