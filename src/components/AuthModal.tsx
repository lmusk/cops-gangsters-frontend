import { Dialog, DialogBackdrop, DialogPanel, DialogTitle } from '@headlessui/react';
import { useState } from 'react';

export const AuthModal = ({ openModal, toggleModal }: { openModal: boolean, toggleModal: () => void }) => {
    console.log(openModal);
    const [userName, setUserName] = useState<string>("");
    const [phoneNumber, setPhoneNumber] = useState<string>("");
    const [email, setEmail] = useState<string>("");

    const onRegister = () => {

    }
    return (
        <Dialog open={openModal} onClose={toggleModal} className="relative z-10">
            <DialogBackdrop
                transition
                className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity data-[closed]:opacity-0 data-[enter]:duration-300 data-[leave]:duration-200 data-[enter]:ease-out data-[leave]:ease-in"
            />
            <div className="fixed inset-0 z-10 w-screen overflow-y-auto">
                <div className="flex min-h-full items-end justify-center p-4 text-center sm:items-center sm:p-0">
                    <DialogPanel
                        transition
                        className="relative transform overflow-hidden rounded-lg bg-white text-left shadow-xl transition-all data-[closed]:translate-y-4 data-[closed]:opacity-0 data-[enter]:duration-300 data-[leave]:duration-200 data-[enter]:ease-out data-[leave]:ease-in sm:my-8 sm:w-full sm:max-w-lg data-[closed]:sm:translate-y-0 data-[closed]:sm:scale-95"
                    >
                        <div className="bg-white px-4 pb-4 pt-5 sm:p-6 sm:pb-4">
                            <div className="sm:flex sm:items-start w-full">
                                <div className="mt-3 text-center sm:ml-4 sm:mt-0 sm:text-left w-full">
                                    <DialogTitle as="h3" className="text-base font-semibold leading-6 text-gray-900">
                                        Registration
                                    </DialogTitle>
                                    <div className='flex flex-col gap-3 mt-5 w-full'>
                                        <div>
                                            <label>User Name *</label>
                                            <input className='border border-black w-full p-2 rounded-md' type='text' onChange={(e) => setUserName(e.target.value)} value={userName} />
                                        </div>
                                        <div>
                                            <label>Email</label>
                                            <input className='border border-black w-full p-2 rounded-md' type='email' onChange={(e) => setEmail(e.target.value)} value={email} />
                                        </div>
                                        <div>
                                            <label>Phone Number</label>
                                            <input className='border border-black w-full p-2 rounded-md' type='text' onChange={(e) => setPhoneNumber(e.target.value)} value={phoneNumber} />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="bg-gray-50 px-4 py-3 sm:flex sm:flex-row-reverse sm:px-6">
                            <button
                                type="button"
                                data-autofocus
                                onClick={onRegister}
                                className="mt-3 inline-flex w-full justify-center rounded-md bg-green-500  px-3 py-2 text-sm font-semibold text-black shadow-sm ring-1 ring-inset ring-gray-300 hover:bg-gray-50 sm:mt-0 sm:w-auto"
                            >
                                Registration
                            </button>
                        </div>
                    </DialogPanel>
                </div>
            </div>
        </Dialog>
    )
}