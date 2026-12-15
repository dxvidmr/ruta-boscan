import { createContext } from 'svelte';
import type { Writable } from 'svelte/store';

type ControlPlano = {
	valor: number;
	cambiar: (valor: number) => void;
};

export const [getControlPlano, setControlPlano] =
	createContext<Writable<ControlPlano | undefined>>();
